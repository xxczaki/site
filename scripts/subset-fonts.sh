#!/usr/bin/env bash
# Generates the fonts the site uses (src/fonts) from Dinamo's student font pack.
# Usage: scripts/subset-fonts.sh <path to the unzipped pack>
# Needs uv (https://docs.astral.sh/uv/). Encrypt the results with scripts/encrypt-fonts.sh before committing.
set -euo pipefail

PACK=$(cd "$1" && pwd)
cd "$(dirname "$0")/../src/fonts"

# A character missing here renders in a fallback font, so add it before using it in content.
CHARS='U+0020-007E'                                                  # ASCII
CHARS+=',U+00D3,U+00F3,U+0104-0107,U+0118-0119,U+0141-0144'          # Polish
CHARS+=',U+015A-015B,U+0179-017C'                                    # Polish
CHARS+=',U+00A0,U+2013,U+2018,U+2019,U+201C,U+201D,U+2026'           # nbsp – ‘ ’ “ ” …

# Dinamo's license allows subsetting (§ 8.5) but no other modifications (§ 9), so only drop glyphs here.
# Kerning would add 25 KB. Name records hold the license text.
uvx --from 'fonttools[woff]==4.69.1' pyftsubset "$PACK/ABC Whyte/WOFF2/ABCWhytePlusVariableEdu.woff2" \
	--output-file=ABCWhytePlusVariableEdu.woff2 --flavor=woff2 --name-IDs='*' --layout-features='ccmp,locl' --unicodes="$CHARS"
