import argparse
import hashlib
import json
import mmap
import struct
from pathlib import Path

from build import BASE, ELF, FOOTER, PH, ROW, SH, TRAILER, VIRTUAL_ROOT, digest, local_path, write_json


def verify(project, binary):
    config = json.loads((project / "project.json").read_bytes())
    original_prefix = (project / "runtime" / "elf-prefix.bin").read_bytes()
    with binary.open("rb") as file, mmap.mmap(file.fileno(), 0, access=mmap.ACCESS_READ) as data:
        header = ELF.unpack_from(data)
        section = SH.unpack_from(data, header[6] + config["bun_section"] * SH.size)
        section_offset, section_length = section[4:6]
        prefix_paths = (40, header[5] + config["last_load_segment"] * PH.size + 32)
        if section_offset != config["graph_offset"] or section_offset != len(original_prefix):
            raise ValueError("The rebuilt graph was moved into another native ELF range")
        intervals = [(0, prefix_paths[0]), (prefix_paths[0] + 8, prefix_paths[1]),
                     (prefix_paths[1] + 16, section_offset)]
        for start, end in intervals:
            if hashlib.sha256(data[start:end]).digest() != hashlib.sha256(original_prefix[start:end]).digest():
                raise ValueError(f"Native bytes changed outside expected ELF header fields: {start:#x}..{end:#x}")
        end = section_offset + section_length
        if data[end - len(TRAILER):end] != TRAILER or struct.unpack_from("<Q", data, section_offset)[0] + 8 != section_length:
            raise ValueError("Invalid Bun section length or marker")
        graph_base = section_offset + 8
        footer_at = end - len(TRAILER) - FOOTER.size
        contents_size, table_start, table_size, entry, argv_start, argv_size, flags = FOOTER.unpack_from(data, footer_at)
        if (entry, flags) != (config["entry_index"], config["flags"]) or footer_at != graph_base + contents_size:
            raise ValueError("Incorrect rebuilt footer")
        if data[graph_base + argv_start:graph_base + argv_start + argv_size] != config["compile_exec_args"].encode():
            raise ValueError("Compile-time flags changed")
        if table_size != ROW.size * len(config["modules"]) or table_start + table_size + 8 != contents_size:
            raise ValueError("Incorrect module table length")
        mask, value = struct.unpack_from("<II", data, graph_base + table_start + table_size)
        if {"mask": mask, "value": value} != config["runtime_options"]:
            raise ValueError("Runtime options changed")
        source_count = 0
        for index, local in enumerate(config["modules"]):
            fields = ROW.unpack_from(data, graph_base + table_start + index * ROW.size)
            name_offset, name_length, content_offset, content_length = fields[:4]
            name = data[graph_base + name_offset:graph_base + name_offset + name_length].decode()
            if name != local["name"] or not name.startswith(VIRTUAL_ROOT):
                raise ValueError(f"Incorrect embedded module name: {name}")
            if any(fields[4:12]) or tuple(fields[13:]) != (local["loader"], local["format"], local["side"]):
                raise ValueError(f"Unexpected cache pointer or loader flags: {name}")
            mode = fields[12]
            content = data[graph_base + content_offset:graph_base + content_offset + content_length]
            original = local_path(project, local["path"]).read_bytes()
            if local["text_source"]:
                if mode not in (1, 2):
                    raise ValueError(f"Invalid source text encoding: {name}")
                content = content.decode("latin-1" if mode == 1 else "utf-16-le").encode("utf-8")
                source_count += 1
            if content != original:
                raise ValueError(f"Module source or asset differs from the build input: {name}")
    return {
        "binary": binary.name,
        "size": binary.stat().st_size,
        "sha256": digest(binary),
        "source_modules_verified": source_count,
        "assets_verified": len(config["modules"]) - source_count,
        "embedded_js_cache_entries": 0,
        "native_elf_prefix_verified_except_elf_table_offsets": True,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Verify the rebuilt ELF against its editable source inputs")
    parser.add_argument("binary", nargs="?", type=Path, default=BASE / "dist" / "claude-code-rebuilt-linux-x64")
    args = parser.parse_args()
    result = verify(BASE, args.binary)
    write_json(BASE / "dist" / "verification.json", result)
    print(json.dumps(result, indent=2))
