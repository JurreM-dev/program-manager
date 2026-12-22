#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_FILE="${1:-"$SCRIPT_DIR/main.qs"}"

if [[ "$SOURCE_FILE" != /* ]]; then
	SOURCE_FILE="$PWD/$SOURCE_FILE"
fi

if [[ ! -f "$SOURCE_FILE" ]]; then
	echo "Q# source file not found: $SOURCE_FILE" >&2
	echo "Usage: $0 [source.qs]" >&2
	exit 1
fi

for tool in node npm; do
	if ! command -v "$tool" >/dev/null 2>&1; then
		echo "$tool is required to build the Q# browser runner." >&2
		exit 1
	fi
done

BUILD_DIR="$(mktemp -d "${TMPDIR:-/tmp}/quantum-lab.XXXXXX")"
trap 'rm -rf -- "$BUILD_DIR"' EXIT

DEPS_DIR="$BUILD_DIR/deps"
STAGE_DIR="$BUILD_DIR/dist"
DIST_DIR="$SCRIPT_DIR/dist"
mkdir -p "$DEPS_DIR" "$STAGE_DIR"

npm install \
	--prefix "$DEPS_DIR" \
	--cache "$BUILD_DIR/npm-cache" \
	--no-save \
	--no-package-lock \
	qsharp-lang@1.35.0 \
	esbuild

cat > "$DEPS_DIR/runner.js" <<'EOF'
import { getCompiler, loadWasmModule, QscEventTarget } from "qsharp-lang";

async function runQsharp({ expression = "", shots = 1 } = {}) {
  const wasmResponse = await fetch(
    new URL("./qsc_wasm_bg.wasm", import.meta.url),
  );
  if (!wasmResponse.ok) {
    throw new Error(`Unable to load Q# WebAssembly: ${wasmResponse.status}`);
  }
  await loadWasmModule(await wasmResponse.arrayBuffer());

  const sourceResponse = await fetch(new URL("./main.qs", import.meta.url));
  if (!sourceResponse.ok) {
    throw new Error(`Unable to load Q# source: ${sourceResponse.status}`);
  }
  const source = await sourceResponse.text();

  const compiler = await getCompiler();
  const results = new QscEventTarget(true);
  results.addEventListener("Message", (event) => console.log(event.detail));
  results.addEventListener("Result", (event) => console.log(event.detail));

  await compiler.run(
    { sources: [["main.qs", source]], languageFeatures: [] },
    expression,
    shots,
    results,
  );
  return results.getResults();
}

globalThis.runQsharp = runQsharp;
void runQsharp().catch((error) => {
  console.error("Q# execution failed:", error);
});
EOF

npm --prefix "$DEPS_DIR" --cache "$BUILD_DIR/npm-cache" exec -- esbuild \
	"$DEPS_DIR/runner.js" \
	--bundle \
	--platform=browser \
	--format=esm \
	--target=es2022 \
	--outfile="$STAGE_DIR/runner.js"

cp "$DEPS_DIR/node_modules/qsharp-lang/lib/web/qsc_wasm_bg.wasm" "$STAGE_DIR/"
cp "$SOURCE_FILE" "$STAGE_DIR/main.qs"

mkdir -p "$DIST_DIR"
cp "$STAGE_DIR/runner.js" "$DIST_DIR/runner.js"
cp "$STAGE_DIR/qsc_wasm_bg.wasm" "$DIST_DIR/qsc_wasm_bg.wasm"
cp "$STAGE_DIR/main.qs" "$DIST_DIR/main.qs"

echo "Built browser Q# runner in $DIST_DIR"
