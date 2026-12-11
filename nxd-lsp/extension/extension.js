const vscode = require('vscode');
const {
    LanguageClient,
    TransportKind
} = require('vscode-languageclient/node');
const path = require('path');
const fs = require('fs');

let client;

function getLspPath(extensionPath) {
 // Prefer the bundled Linux x64 release executable.
 if (process.platform === 'linux' && process.arch === 'x64') {
  const bundledLsp = path.join(
   extensionPath,
   'bin',
   'linux-x64',
   'nxdlang_lsp'
  );

  if (fs.existsSync(bundledLsp)) {
   return bundledLsp;
  }
 }

  // Prefer the bundled Windows x64 release executable.
 if (process.platform === 'win32' && process.arch === 'x64') {
  const bundledLsp = path.join(
   extensionPath,
   'bin',
   'windows-x64',
   'nxdlang_lsp.exe'
  );

  if (fs.existsSync(bundledLsp)) {
   return bundledLsp;
  }
 }
 // Fall back to the local development executable.
 const localLsp = path.join(
  process.env.HOME || '',
  'Projects',
  'nxdlang_lsp',
  'target',
  'debug',
  'nxdlang_lsp'
 );

 if (fs.existsSync(localLsp)) {
  return localLsp;
 }

 return null;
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