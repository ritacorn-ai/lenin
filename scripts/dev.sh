#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NODE="${CURSOR_NODE:-/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node}"
NPM_DIR="$ROOT/.tools/npm"
NPM_CLI="$NPM_DIR/package/bin/npm-cli.js"

if [ ! -x "$NODE" ]; then
  echo "Node not found at $NODE"
  echo "Set CURSOR_NODE to your node binary or install Node.js."
  exit 1
fi

if [ ! -f "$NPM_CLI" ]; then
  echo "Bootstrapping npm..."
  mkdir -p "$NPM_DIR"
  curl -fsSL "https://registry.npmjs.org/npm/-/npm-10.9.2.tgz" -o "$NPM_DIR/npm.tgz"
  tar -xzf "$NPM_DIR/npm.tgz" -C "$NPM_DIR"
fi

cd "$ROOT"

if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  "$NODE" "$NPM_CLI" install
fi

echo "Starting dev server at http://localhost:3000"
"$NODE" "$NPM_CLI" run dev
