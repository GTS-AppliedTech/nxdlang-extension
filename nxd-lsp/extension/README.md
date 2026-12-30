# NXD Language

#### *Official Visual Studio Code language support for the NXD programming language.*

NXD is a standalone programming language under active development. Its language semantics are defined independently of its optional backend targets, including Nim, D, and Elixir.

This extension provides syntax highlighting, compiler-backed diagnostics, and language intelligence for `.nxd` files through the NXD Language Server.

## Features

### Language Support

- `.nxd` file recognition
- NXD source file icons
- TextMate syntax highlighting
- Semantic token highlighting
- Context-aware code completion
- Symbol hover information
- Compiler-backed errors and warnings
- Diagnostic codes and source locations

### Compiler Diagnostics

NXD diagnostics originate from the compiler's parsing and semantic analysis infrastructure.

Diagnostic families include:

- `NXD-P1xxx` — Parser diagnostics
- `NXD-W2xxx` — Compiler warnings
- `NXD-S3xxx` — Semantic diagnostics
- `NXD-LSPxxxx` — Language-server integration diagnostics

For diagnostic definitions and explanations, consult the compiler's diagnostic documentation.

## Architecture

NXD separates language implementation from editor integration.

- **nxd_language** — Compiler, language semantics, and diagnostics
- **nxdlang_lsp** — Editor-neutral Language Server Protocol implementation
- **nxdlang-extension** — Visual Studio Code client and editor assets

The extension uses `nxdlang_lsp` for language intelligence rather than implementing its own compiler or semantic analyzer.

## Platform Support

The extension bundles precompiled NXD language-server executables for:

| Operating System | Architecture | Runtime |
|---|---|---|
| Linux | x86_64 | GNU |
| Linux | i686 | GNU |
| Linux | AArch64 | GNU |
| Windows | x86_64 | MSVC |
| Windows | i686 | MSVC |
| Windows | x86_64 | GNU |
| Windows | i686 | GNU |

Platform availability does not guarantee compatibility with every operating-system version or hardware configuration.

Additional standalone language-server builds, including statically linked Linux musl variants, are available through the NXD Language Server releases.

Platform compatibility testing is ongoing. Community testing and issue reports are welcome.

## Development Status

NXD and its developer tooling remain under active development.

Current areas of work include:

- Expanded compiler diagnostics
- Improved language-server capabilities
- Go to Definition
- Additional editor integrations
- Cross-platform compatibility testing
- Continued language and semantic development

For current implementation details, consult the NXD repositories and project documentation.

## Version

**Current extension version:** v0.4.1

*The NXD language server is versioned and released independently of the Visual Studio Code extension.*
