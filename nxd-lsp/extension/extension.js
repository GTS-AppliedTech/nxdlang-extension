const vscode = require('vscode');
const {
    LanguageClient,
    TransportKind
} = require('vscode-languageclient/node');
const path = require('path');
const fs = require('fs');

let client;

function getLspPath(extensionPath) {
    // Explicit development override.
    const developmentLsp = process.env.NXD_LSP_DEV_PATH;

    if (developmentLsp && fs.existsSync(developmentLsp)) {
        return developmentLsp;
    }

    // Default platform binaries.
    const binaries = {
        'linux-x64': 'linux-x64/nxdlang_lsp',
        'linux-arm64': 'linux-arm64/nxdlang_lsp',
        'linux-ia32': 'linux-ia32/nxdlang_lsp',
        'win32-x64': 'windows-x64/nxdlang_lsp.exe',
        'win32-ia32': 'windows-ia32/nxdlang_lsp.exe'
    };

    // Optional Windows GNU binaries.
    const gnuBinaries = {
        'win32-x64': 'windows-x64-gnu/nxdlang_lsp.exe',
        'win32-ia32': 'windows-ia32-gnu/nxdlang_lsp.exe'
    };

    const platformKey = `${process.platform}-${process.arch}`;

    // GNU is explicitly selected through an environment variable.
    const useGnu = process.env.NXD_LSP_WINDOWS_ABI === 'gnu';

    const binary = useGnu
        ? gnuBinaries[platformKey] || binaries[platformKey]
        : binaries[platformKey];

    if (!binary) {
        return null;
    }

    const bundledLsp = path.join(extensionPath, 'bin', binary);

    return fs.existsSync(bundledLsp) ? bundledLsp : null;
}

function deactivate() {
 if (client) {
  return client.stop();
 }
}

function activate(context) {
 const lspPath = getLspPath(context.extensionPath);

 if (lspPath) {
  const serverOptions = {
   run: {
    command: lspPath,
    transport: TransportKind.stdio
   },
   debug: {
    command: lspPath,
    transport: TransportKind.stdio
   }
  };

  const clientOptions = {
   documentSelector: [
    { scheme: 'file', language: 'nxd' }
   ]
  };

  client = new LanguageClient(
   'nxd',
   'NXD Language Server',
   serverOptions,
   clientOptions
  );

  client.start();
 }
}

module.exports = {
 activate,
 deactivate
};
