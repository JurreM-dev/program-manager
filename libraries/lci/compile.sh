#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
TMP_ROOT="$SCRIPT_DIR/tmp"
DIST_DIR="$SCRIPT_DIR/dist"
LCI_COMMIT="a0a376752387e81d6c0e3783fde2a19adf4a11a5"
LCI_URL="https://github.com/justinmeza/lci.git"

for tool in emcc git tar gzip; do
	if ! command -v "$tool" >/dev/null 2>&1; then
		echo "$tool is required to build the lci WebAssembly runtime." >&2
		exit 1
	fi
done

if [[ ! -f /usr/include/readline/readline.h ]]; then
	echo "Install libreadline development headers before building lci." >&2
	exit 1
fi

mkdir -p "$TMP_ROOT"
BUILD_DIR="$(mktemp -d "$TMP_ROOT/lci.XXXXXX")"
cleanup() {
	rm -rf -- "$BUILD_DIR"
	rmdir -- "$TMP_ROOT" 2>/dev/null || true
}
trap cleanup EXIT

LCI_DIR="$BUILD_DIR/lci"
INCLUDE_DIR="$BUILD_DIR/include"
STAGE_DIR="$BUILD_DIR/stage"
mkdir -p "$LCI_DIR" "$INCLUDE_DIR" "$STAGE_DIR"

git -C "$LCI_DIR" init --quiet
git -C "$LCI_DIR" remote add origin "$LCI_URL"
git -C "$LCI_DIR" fetch --quiet --depth 1 origin "$LCI_COMMIT"
git -C "$LCI_DIR" checkout --quiet --detach FETCH_HEAD
test "$(git -C "$LCI_DIR" rev-parse HEAD)" = "$LCI_COMMIT"

cp -R /usr/include/readline "$INCLUDE_DIR/"

emcc \
	-Oz \
	-flto \
	-I"$INCLUDE_DIR" \
	"$LCI_DIR/interpreter.c" \
	"$LCI_DIR/lexer.c" \
	"$LCI_DIR/main.c" \
	"$LCI_DIR/parser.c" \
	"$LCI_DIR/tokenizer.c" \
	"$LCI_DIR/unicode.c" \
	"$LCI_DIR/error.c" \
	"$LCI_DIR/binding.c" \
	"$LCI_DIR/inet.c" \
	"$LCI_DIR/intern.c" \
	"$LCI_DIR/vm.c" \
	"$LCI_DIR/jit.c" \
	-lm \
	-sMODULARIZE=1 \
	-sEXPORT_ES6=1 \
	-sEXPORT_NAME=createLci \
	-sENVIRONMENT=web \
	-sALLOW_MEMORY_GROWTH=1 \
	-sSTACK_SIZE=8388608 \
	-sINVOKE_RUN=0 \
	-sEXIT_RUNTIME=0 \
	-sERROR_ON_UNDEFINED_SYMBOLS=0 \
	-sEXPORTED_RUNTIME_METHODS='["callMain","FS"]' \
	-o "$STAGE_DIR/lci.mjs"

git -C "$LCI_DIR" archive --format=tar HEAD |
	gzip > "$STAGE_DIR/lci-source-$LCI_COMMIT.tar.gz"
cp "$LCI_DIR/COPYING" "$STAGE_DIR/COPYING"

mkdir -p "$DIST_DIR"
mv "$STAGE_DIR/lci.mjs" "$DIST_DIR/lci.mjs"
mv "$STAGE_DIR/lci.wasm" "$DIST_DIR/lci.wasm"
mv "$STAGE_DIR/lci-source-$LCI_COMMIT.tar.gz" "$DIST_DIR/lci-source-$LCI_COMMIT.tar.gz"
mv "$STAGE_DIR/COPYING" "$DIST_DIR/COPYING"

echo "Built pinned shared lci WASM runtime in $DIST_DIR"
