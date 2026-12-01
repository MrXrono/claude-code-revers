import argparse
import hashlib
import json
import mmap
import shutil
import struct
import tempfile
from pathlib import Path, PurePosixPath

BASE = Path(__file__).resolve().parent
ELF = struct.Struct("<16sHHIQQQIHHHHHH")
PH = struct.Struct("<II6Q")
SH = struct.Struct("<II4QII2Q")
ROW = struct.Struct("<12I4B")
FOOTER = struct.Struct("<Q6I")
TRAILER = b"\n---- Bun! ----\n"
PT_LOAD = 1
SH_NOBITS = 8
RUNTIME_OPTIONS = 1 << 12
VIRTUAL_ROOT = "/$bunfs/root/"


def digest(path):
    with path.open("rb") as file:
        return hashlib.file_digest(file, "sha256").hexdigest()


def write_json(path, content):
    path.write_text(json.dumps(content, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def local_path(root, relative):
    name = PurePosixPath(relative)
    if name.is_absolute() or ".." in name.parts or "\\" in str(name) or ":" in str(name):
        raise ValueError(f"Unexpected relative path: {relative}")
    return root.joinpath(*name.parts)


def prepare(original, extraction, project):
    graph = json.loads((extraction / "reports" / "modules.json").read_bytes())
    cache = json.loads((extraction / "bytecode" / "index.json").read_bytes())
    if digest(original) != graph["input_sha256"]:
        raise ValueError("The ELF does not match the extraction manifest")
    project.mkdir(parents=True, exist_ok=True)
    (project / "runtime").mkdir(exist_ok=True)
    with original.open("rb") as handle, mmap.mmap(handle.fileno(), 0, access=mmap.ACCESS_READ) as data:
        header = ELF.unpack_from(data)
        if header[0][:7] != b"\x7fELF\x02\x01\x01" or header[2] != 62:
            raise ValueError("Expected a little-endian x86-64 ELF")
        phoff, shoff, phstride, phnum, shstride, shnum, strings_index = (
            header[5], header[6], header[9], header[10], header[11], header[12], header[13]
        )
        if phstride != PH.size or shstride != SH.size:
            raise ValueError("Unrecognized ELF header entry size")
        sections = [SH.unpack_from(data, shoff + index * SH.size) for index in range(shnum)]
        section_names = sections[strings_index][4]
        names = [
            data[section_names + section[0]:data.find(b"\0", section_names + section[0])]
            for section in sections
        ]
        bun_index = names.index(b".bun")
        graph_offset, graph_size = sections[bun_index][4:6]
        if (graph_offset, graph_size) != (graph["section_offset"], graph["section_length"]):
            raise ValueError("ELF .bun placement disagrees with the manifest")
        if data[graph_offset + graph_size - len(TRAILER):graph_offset + graph_size] != TRAILER:
            raise ValueError("The input ELF lacks the expected Bun trailer")
        programs = [PH.unpack_from(data, phoff + index * PH.size) for index in range(phnum)]
        loads = [(index, segment) for index, segment in enumerate(programs) if segment[0] == PT_LOAD]
        last_index, last = max(loads, key=lambda record: record[1][2] + record[1][5])
        tail_offset = last[2] + last[5]
        if not (last[2] < graph_offset < graph_offset + graph_size <= tail_offset <= shoff):
            raise ValueError("The Bun graph is outside the expected last load segment")
        if last[5] != last[6] or any(data[graph_offset+graph_size:tail_offset]):
            raise ValueError("The end of the last PT_LOAD does not match the validated layout")
        for index, section in enumerate(sections):
            _, section_type, _, _, offset, size, *_ = section
            if index != bun_index and section_type != SH_NOBITS and size and graph_offset <= offset < tail_offset:
                raise ValueError(f"The removable ELF range contains section {names[index]!r}")
        prefix = project / "runtime" / "elf-prefix.bin"
        trailer = project / "runtime" / "elf-trailer.bin"
        view = memoryview(data)
        try:
            with prefix.open("wb") as target:
                target.write(view[:graph_offset])
            with trailer.open("wb") as target:
                target.write(view[tail_offset:])
        finally:
            view.release()

    modules = []
    for row in graph["modules"]:
        virtual_path = row["virtual_path"]
        if not virtual_path.startswith(VIRTUAL_ROOT):
            raise ValueError(f"Unexpected virtual path: {virtual_path}")
        virtual_name = virtual_path.removeprefix(VIRTUAL_ROOT)
        is_source = row["loader"] == 1
        if is_source:
            source = row["readable"]
            relative = "src/" + source.removeprefix("readable/")
        else:
            source = row["raw"]
            relative = "assets/" + virtual_name
        target = local_path(project, relative)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(local_path(extraction, source), target)
        modules.append({
            "name": virtual_path,
            "path": relative,
            "text_source": is_source,
            "encoding": row["encoding"],
            "loader": row["loader"],
            "format": row["module_format"],
            "side": row["side"],
        })
    write_json(project / "project.json", {
        "original_sha256": graph["input_sha256"],
        "prefix_sha256": digest(prefix),
        "trailer_sha256": digest(trailer),
        "graph_offset": graph_offset,
        "bun_section": bun_index,
        "tail_offset": tail_offset,
        "last_load_segment": last_index,
        "entry_index": graph["entry_index"],
        "runtime_options": cache["runtime_options"],
        "compile_exec_args": graph["compile_exec_args"],
        "flags": (graph["graph_flags"] & 15) | RUNTIME_OPTIONS,
        "modules": modules,
    })
    print(f"Prepared {sum(m['text_source'] for m in modules):,} source modules and {sum(not m['text_source'] for m in modules):,} assets")


def build_graph(project, configuration):
    graph = bytearray()
    table = bytearray()

    def add(blob, alignment=1, terminator=b"\0"):
        while len(graph) % alignment:
            graph.append(0)
        offset = len(graph)
        graph.extend(blob)
        graph.extend(terminator)
        return offset, len(blob)

    for item in configuration["modules"]:
        name = add(item["name"].encode("utf-8"))
        contents = local_path(project, item["path"]).read_bytes()
        encoding = item["encoding"]
        if item["text_source"]:
            text = contents.decode("utf-8")
            try:
                contents = text.encode("latin-1")
                encoding = 1
            except UnicodeEncodeError:
                contents = text.encode("utf-16-le")
                encoding = 2
        content = add(contents, 2 if encoding == 2 else 1, b"\0\0" if encoding == 2 else b"\0")
        table.extend(ROW.pack(*name, *content, 0, 0, 0, 0, 0, 0, 0, 0,
                              encoding, item["loader"], item["format"], item["side"]))

    argv = add(configuration["compile_exec_args"].encode("utf-8"))
    module_start, module_len = add(table, 4, b"")
    options = configuration["runtime_options"]
    graph.extend(struct.pack("<II", options["mask"], options["value"]))
    graph.extend(FOOTER.pack(len(graph), module_start, module_len, configuration["entry_index"],
                            *argv, configuration["flags"]))
    graph.extend(TRAILER)
    return graph


def build(project, output):
    configuration = json.loads((project / "project.json").read_bytes())
    prefix_path = project / "runtime" / "elf-prefix.bin"
    tail_path = project / "runtime" / "elf-trailer.bin"
    if digest(prefix_path) != configuration["prefix_sha256"] or digest(tail_path) != configuration["trailer_sha256"]:
        raise ValueError("The native Bun runtime input has been modified")
    graph = build_graph(project, configuration)
    graph_offset = configuration["graph_offset"]
    graph_end = graph_offset + 8 + len(graph)
    new_tail_offset = (graph_end + 4095) & ~4095
    delta = new_tail_offset - configuration["tail_offset"]
    tail = bytearray(tail_path.read_bytes())
    with prefix_path.open("rb") as file:
        header = ELF.unpack(file.read(ELF.size))
    old_shoff = header[6]
    for index in range(header[12]):
        offset = old_shoff - configuration["tail_offset"] + index * SH.size
        section = list(SH.unpack_from(tail, offset))
        if index == configuration["bun_section"]:
            section[5] = 8 + len(graph)
        elif section[1] != SH_NOBITS and section[4] >= configuration["tail_offset"]:
            section[4] += delta
        SH.pack_into(tail, offset, *section)

    output.parent.mkdir(parents=True, exist_ok=True)
    temp = None
    try:
        with prefix_path.open("rb") as prefix, tempfile.NamedTemporaryFile(
            mode="w+b", dir=output.parent, prefix=output.name + ".", suffix=".part", delete=False
        ) as result:
            temp = Path(result.name)
            shutil.copyfileobj(prefix, result, 1024 * 1024)
            if result.tell() != graph_offset:
                raise ValueError("Native prefix does not end at .bun")
            result.write(struct.pack("<Q", len(graph)))
            result.write(graph)
            result.write(bytes(new_tail_offset - graph_end))
            result.write(tail)
            result.seek(40)
            result.write(struct.pack("<Q", old_shoff + delta))
            ph = header[5] + configuration["last_load_segment"] * PH.size
            result.seek(ph)
            last_load = list(PH.unpack(result.read(PH.size)))
            last_load[5] = new_tail_offset - last_load[2]
            last_load[6] = last_load[5]
            result.seek(ph)
            result.write(PH.pack(*last_load))
        temp.chmod(0o755)
        temp.replace(output)
    finally:
        if temp is not None:
            temp.unlink(missing_ok=True)
    print(f"{output} | {output.stat().st_size:,} bytes | SHA-256 {digest(output)}")


def main():
    parser = argparse.ArgumentParser(description="Rebuild the recovered application graph with its original native Bun runtime")
    subcommands = parser.add_subparsers(dest="action", required=True)
    prepare_cli = subcommands.add_parser("prepare")
    prepare_cli.add_argument("--original", required=True, type=Path)
    prepare_cli.add_argument("--extraction", type=Path, default=BASE.parent)
    build_cli = subcommands.add_parser("build")
    build_cli.add_argument("--output", type=Path, default=BASE / "dist" / "claude-code-rebuilt-linux-x64")
    args = parser.parse_args()
    if args.action == "prepare":
        prepare(args.original, args.extraction, BASE)
    else:
        build(BASE, args.output)


if __name__ == "__main__":
    main()
