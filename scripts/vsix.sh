#!/usr/bin/env bash
set -e

echo "================================="
echo "NXD VS Code Extension Packaging"
echo "================================="

cd ~/Projects/nxdlang-extension/nxd-lsp/extension

echo "================================="
echo "Building VSIX Package"
echo "================================="

npx vsce package

echo "================================="
echo "NXD VSIX build completed!"
echo "================================="
