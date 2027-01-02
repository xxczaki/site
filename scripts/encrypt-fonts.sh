#!/bin/sh
# Encrypts the fonts in src/fonts, because Dinamo's license doesn't allow them in a public repository.
set -e

: "${FONT_KEY:?FONT_KEY is not set}"

for f in src/fonts/*.woff2; do
  openssl aes-256-cbc -pbkdf2 -in "$f" -out "$f.enc" -pass env:FONT_KEY
  echo "Encrypted $f"
done
