import argparse
import json
import mmap
import struct
from pathlib import Path

from build import BASE, FOOTER, ROW, TRAILER, digest, local_path


def hydrate(original, output=BASE):
    config = json.loads((output / "project.json").read_bytes())
    if digest(original) != config["original_sha256"]:
        raise ValueError("The input must be the exact Claude Code 2.1.333 Linux x86-64 ELF")
    start = config["graph_offset"]
    tail = config["tail_offset"]

    with original.open("rb") as file, mmap.mmap(file.fileno(), 0, access=mmap.ACCESS_READ) as data:
        graph = start + 8
        length, = struct.unpack_from("<Q", data, start)
        end = graph + length
        footer_at = end - len(TRAILER) - FOOTER.size
        if data[end - len(TRAILER):end] != TRAILER or not graph < footer_at < end <= tail:
            raise ValueError("Invalid Bun graph bounds")
        byte_count, table_start, table_size, entry, *_ = FOOTER.unpack_from(data, footer_at)
        if graph + byte_count != footer_at or table_start + table_size > byte_count:
            raise ValueError("Invalid Bun module table range")
        if table_size != ROW.size * len(config["modules"]) or entry != config["entry_index"]:
            raise ValueError("The original module table differs from the publication manifest")

        runtime = output / "runtime"
        runtime.mkdir(exist_ok=True)
        for name, offset, limit, checksum in (
            ("elf-prefix.bin", 0, start, config["prefix_sha256"]),
            ("elf-trailer.bin", tail, len(data), config["trailer_sha256"]),
        ):
            target = runtime / name
            view = memoryview(data)[offset:limit]
            try:
                with target.open("wb") as stream:
                    stream.write(view)
            finally:
                view.release()
            if digest(target) != checksum:
                raise ValueError(f"Incorrect native-runtime component: {name}")

        assets = 0
        for index, item in enumerate(config["modules"]):
            fields = ROW.unpack_from(data, graph + table_start + index * ROW.size)
            name, name_length, contents, size = fields[:4]
            if name + name_length > byte_count or contents + size > byte_count:
                raise ValueError(f"Module {index} extends beyond the graph")
            if data[graph + name:graph + name + name_length].decode() != item["name"]:
                raise ValueError(f"Unexpected module name at index {index}")
            if tuple(fields[12:]) != (item["encoding"], item["loader"], item["format"], item["side"]):
                raise ValueError(f"Unexpected loader or encoding at module index {index}")
            if item["text_source"]:
                continue
            target = local_path(output, item["path"])
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data[graph + contents:graph + contents + size])
            assets += 1
    print(f"Restored the original native runtime and {assets:,} assets")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Extract the build dependencies from the original Linux ELF")
    parser.add_argument("original", type=Path)
    hydrate(parser.parse_args().original)
