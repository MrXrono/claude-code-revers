# claude code revers

Редактируемый JavaScript, извлечённый из сборки Claude Code 2.1.333 для Linux x86‑64. В `src/` находятся 3 834 модуля, включая точку входа [src/cli.js](src/cli.js). [project.json](project.json) связывает модули с путями виртуальной файловой системы Bun.

## Сборка

Требуется Python 3.11 или новее и официальный бинарник Claude Code **2.1.333 для Linux x86‑64** с SHA‑256 `d8b4eb85b7df544a72d690779048ec5eff60c1475f00cdd4f73d0c473634967b`. [Релиз](https://downloads.claude.ai/claude-code-releases/2.1.333/linux-x64/claude) · [Манифест релиза](https://downloads.claude.ai/claude-code-releases/2.1.333/manifest.json).

```bash
python3 hydrate.py /path/to/original/claude
python3 build.py build
python3 verify_build.py
./dist/claude-code-rebuilt-linux-x64 --version
```

Команда `hydrate.py` извлекает нативную среду Bun и 249 ресурсов, включая нативные библиотеки. Эти файлы хранятся локально. `build.py` пакует изменяемый JavaScript из `src/` вместе с ними. Bun компилирует JavaScript из новой секции ELF при запуске. Для пересборки после правок повторите `build.py build`.

Сборка проверена в изолированном Debian на командах `--version`, `--help` и `doctor --help`. [Описание формата Bun](https://github.com/oven-sh/bun/blob/main/src/standalone_graph/StandaloneModuleGraph.rs).
