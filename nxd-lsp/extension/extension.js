const vscode = require('vscode');
const {
    LanguageClient,
    TransportKind
} = require('vscode-languageclient/node');
const path = require('path');
const fs = require('fs');

let client;

function getLspPath(extensionPath) {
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
function deactivate() {
 if (client) {
  return client.stop();
 }
}

module.exports = {
 activate,
 deactivate
};