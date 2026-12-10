#!/usr/bin/env bash
set -e

echo "================================="
echo "Project root verification"
echo "================================="
cd ~/Projects/nxdlang-extension

echo "================================="
echo "Ensuring build integrity"
echo "================================="
cargo build

echo "================================="
echo "Moving to LSP root"
echo "================================="
cd ~/Projects/nxdlang-extension/nxd-lsp/extension

echo "================================="
echo "Building LSP"
echo "================================="
npx vsce package

echo "================================="
echo "NXD .vsix build completed!" 
echo "================================="

