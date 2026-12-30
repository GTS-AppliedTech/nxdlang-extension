# Changelog

All notable changes to the NXD Visual Studio Code extension are documented here.

## [0.4.2] 2026-12-30

### Changed

- Replaced bundled Linux GNU language-server binaries with
  statically linked musl builds for x86_64, i686, and ARM64.
- Expanded potential compatibility across GNU/Linux and
  musl-based Linux distributions.
- Preserved existing Linux platform-selection behavior.
- Kept Windows MSVC and GNU binaries unchanged.

### Compatibility

- x86_64 and i686 musl binaries have passed editor integration
  testing on fedora Linux and Ubuntu Linux.
- ARM64 musl runtime compatibility remains unverified.
- Additional distribution and architecture testing is ongoing.

## [0.4.1] - 2026-12-29

### Security

- Updated the transitive `minimatch` dependency from 11.0.12 to 11.0.31.
- Updated associated transitive dependencies:
  - `@isaacs/nonrecursive-glob-match` to 1.1.14.
  - `brace-expansion` to 5.1.6.
- Addressed the reported moderate-severity Dependabot security alert.

### Maintenance

- Updated dependency lockfile.
- No changes to NXD language semantics or language-server functionality.

## [0.4.0] - 2026-12-27

### Added

- Bundled Linux AArch64 and i686 language-server executables.
- Bundled Windows i686 MSVC language-server executable.
- Added Windows GNU language-server variants for x86_64 and i686.
- Expanded platform-selection support for bundled language-server executables.
- Added Windows GNU runtime selection through `NXD_LSP_WINDOWS_ABI`.

### Changed

- Expanded bundled language-server distribution to seven platform variants.
- Updated bundled language-server executables to NXD LSP v0.2.0.
- Preserved development-server override support through `NXD_LSP_DEV_PATH`.

### Notes

- Platform compatibility testing remains ongoing.
- Linux musl builds are distributed separately through NXD Language Server releases and are not currently bundled with the extension.

---

## [v0.3.3] - 2026-12-10

### Added

- Bundled optimized Windows x64 `nxdlang_lsp.exe` executable.
- Added automatic Windows x64 platform detection.
- Extended bundled language-server support to Linux and Windows.

### Changed

- Updated executable selection to launch the appropriate
  platform-specific language server.
- Preserved the verified Linux x64 implementation.
- Retained the local development executable fallback.

### Verified

- Windows 11 x64 language-server initialization.
- Compiler-backed diagnostics and diagnostic hover.
- Symbol hover information.
- Context-aware code completion.
- Semantic highlighting.
- Linux x64 functionality previously verified on Fedora.

### Platform Support

- Linux x86_64: Supported and tested on Fedora.
- Windows x86_64: Supported and tested on Windows 11.
- macOS: Not yet bundled or verified.

---

## [v0.3.2] - 2026-12-10

### Added

- Bundled optimized Linux x86_64 `nxdlang_lsp` executable.
- Added automatic platform detection for Linux x64.
- Added bundled language-server executable discovery.

### Changed

- Updated the VS Code extension to prioritize the bundled
  Linux language server over the local development executable.
- Preserved the existing development executable as a fallback.
- Improved standalone extension distribution for Linux users.

### Verified

- Bundled Linux release executable launches successfully.
- Compiler-backed diagnostics and diagnostic hover.
- Symbol hover information.
- Context-aware code completion.
- Semantic highlighting.
- VSCE recognizes the bundled executable for packaging.

### Platform Support

- Linux x86_64: Bundled executable verified on Fedora.
- Windows and macOS: Standalone binaries not yet bundled.

---

## [v0.3.1] - 2026-12-10

### Added

- Integrated the standalone, editor-neutral `nxdlang_lsp`
  language server.
- Added compiler-backed symbol hover information.
- Added context-aware code completion.
- Added LSP-based semantic token highlighting.
- Added support for compiler diagnostics through the
  Language Server Protocol.

### Changed

- Replaced the legacy extension-side Rust validator
  architecture with a dedicated LSP client.
- Centralized language semantics and compiler analysis
  in `nxd_language`.
- Moved language-server responsibilities to `nxdlang_lsp`.
- Simplified the VS Code extension to focus on editor
  integration, syntax definitions, and file icons.
- Updated extension documentation to reflect the
  three-repository architecture.
- Updated VSIX packaging to remove the obsolete
  Cargo build dependency.

### Removed

- Legacy `lsp_parser` Rust executable.
- Legacy `lsp_validate` Rust executable.
- Bundled Linux and Windows validator binaries.
- Obsolete Cargo manifest and dependency lockfile.
- Legacy JavaScript diagnostic providers.
- Obsolete Rust build script.

### Verified

- Compiler-backed diagnostics and diagnostic hover.
- Symbol hover information.
- Context-aware code completion.
- Semantic highlighting.
- JavaScript syntax validation.
- VS Code extension integration on Fedora Linux.

### Distribution

- The extension now uses the independently maintained
  `nxdlang_lsp` language server.
- VSIX packaging does not automatically compile or
  bundle the language server.


---

**[v0.2.15] 10.28.2026**
### Added

    Cross-platform LSP validator support for:
        Linux x64
        Windows x64

    Platform-specific validator binary selection for supported extension environments.
    Expanded semantic diagnostics for NXD async and concurrency behavior.

    Async/concurrency diagnostic subcodes under NXD-S3005, including validation for:
        AWAIT
        SPAWN
        SEND
        RECV
        ASYNC context
        PING
        ESC
        TIMEOUT
        SYNC
        CHANNEL
        TASK
    Semantic support for Task[T], ProcessHandle[T], ReceiveOperation[T], and ongoing Channel[T] support.
    Parser support for newer concurrency constructs including TASK, SYNC, and CHANNEL.

### Changed

    Expanded async/concurrency validation to distinguish operation-specific failures from general ASYNC context violations.
    TASK now participates in ASYNC context validation and has dedicated invalid-target diagnostics.
    SYNC is treated as a synchronization boundary that may be used from synchronous or asynchronous contexts.
    CHANNEL declarations may exist outside an ASYNC FUNC, allowing communication infrastructure to be established independently of active asynchronous execution.
    PING validation is restricted to direct SEND and RECV targets.
    Async/concurrency expressions use inside-out semantic validation so nested operations retain ownership of their own diagnostics.
    Continued development of ESC and TIMEOUT compatibility with managed asynchronous tasks.

### Platform Support

**Currently packaged validator binaries:**

    Linux x64
    Windows x64

**Planned:**

    macOS Intel / x64
    macOS Apple Silicon / ARM64

**In Progress**

    Completion and refinement of NXD async/concurrency runtime semantics.
    Channel[T] integration with message-passing operations.
    Additional ESC, TIMEOUT, and TASK compatibility validation.
    Continued expansion of the semantic test corpus.
    Synchronization semantics beyond the async-specific diagnostic family.
    Literal diagnostic subcodes.

---

**[v0.2.6]**
**Added**

    Initial published release of the NXD Visual Studio Code extension.
