# NXD Language Extension

Editor tooling for the **NXD programming language**, including the VS Code extension and the NXD language-server/diagnostic 
integration.

This repository is intentionally separate from the core [`nxd_language`](https://github.com/GTS-AppliedTech/nxd_language) 
compiler repository so editor tooling can evolve independently while continuing to use the compiler as the authoritative 
implementation of NXD syntax and semantics.

## Project Scope

This repository provides the Visual Studio Code integration
for the NXD programming language.

Its responsibilities include:

- VS Code extension activation and LSP client integration
- TextMate syntax highlighting
- Semantic highlighting through nxdlang_lsp
- Language configuration
- NXD file icons and extension assets
- Extension packaging and distribution

NXD language tooling is organized across three repositories:

- nxd_language: Compiler, parser, semantic analysis,
  intermediate representation, and diagnostics.
- nxdlang_lsp: Editor-neutral Language Server Protocol
  implementation, including diagnostics, hover,
  completion, and semantic highlighting.
- nxdlang-extension: VS Code integration and presentation.

The extension does not independently implement NXD
language semantics or compile its own Rust validators.

---

## Repository Relationships

NXD development is organized across three repositories,
each with a distinct responsibility.

### nxd_language

The authoritative implementation of NXD syntax,
language semantics, compiler diagnostics, and code generation.

### nxdlang_lsp

The editor-neutral Language Server Protocol implementation.

It consumes compiler functionality from nxd_language
and exposes language intelligence to compatible editors.

### nxdlang-extension

The Visual Studio Code extension.

It connects VS Code to nxdlang_lsp and provides
editor-specific features such as file icons,
TextMate syntax definitions, and language configuration.

### Architecture

```text
nxd_language
    |
    | Compiler and semantic analysis APIs
    v
nxdlang_lsp
    |
    | Language Server Protocol
    v
nxdlang-extension
    |
    | VS Code integration
    v
Visual Studio Code
```

This separation keeps language semantics centralized
in nxd_language while allowing different editors
to consume the same language server.

---

## Repository Layout

The NXD VS Code extension is organized as follows:

```text
nxdlang-extension/
|-- nxd-lsp/
|   |-- docs/
|   |   |-- LSP_DIAGNOSTICS.md
|   |   `-- vsc-extension-quickstart.md
|   |-- extension/
|   |   |-- fileicons/
|   |   |-- images/
|   |   |-- syntaxes/
|   |   |-- .vscodeignore
|   |   |-- CHANGELOG.md
|   |   |-- extension.js
|   |   |-- language-configuration.json
|   |   |-- package.json
|   |   `-- package-lock.json
|   `-- LSP-test.nxd
|-- scripts/
|   `-- vsix.sh
|-- CODE_OF_CONDUCT.md
|-- CONTRIBUTING.md
|-- LICENSE.md
`-- README.md
```

The extension contains no independent Rust parser,
validator, or compiler implementation.

Language intelligence is provided by the separate
nxdlang_lsp server, which uses nxd_language as its
authoritative compiler library.

---

## Building

The NXD VS Code extension is packaged independently
from the NXD compiler and language server.

### Prerequisites

- Node.js
- npm
- Visual Studio Code Extension Manager (vsce)

### Packaging

From the repository root, run:

```bash
./scripts/vsix.sh
```

The packaging script changes to the extension directory:

```text
nxd-lsp/extension/
```

It then executes:

```bash
npx vsce package
```

This generates a `.vsix` package for installation
or distribution.

### Language Server

The extension communicates with the separate
`nxdlang_lsp` language server.

The language server is developed and built independently
from this repository.

The compiler library, `nxd_language`, provides the
underlying language semantics and compiler diagnostics.

Packaging the VS Code extension does not automatically
compile or bundle the language server.

---

## Extension Packages

Generated `.vsix` packages are build artifacts and should not normally be committed to the repository. Published packages and 
release binaries should be distributed through the project's chosen release channels.

---

## Contributing

Contributions to the NXD editor tooling are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for repository scope, development 
expectations, testing guidance, and contribution workflow.

For changes to NXD itself, including grammar, compiler semantics, IR behavior, diagnostics, and backend behavior, use the
[`nxd_language`](https://github.com/GTS-AppliedTech/nxd_language) repository instead.

---

## License

NXD Language Extension is licensed under the [MIT License](LICENSE.md). See the repository's license file for details.

---

## Author

Created and maintained by Gabriel Ty Spencer / GTS Applied Technology.
