#!/bin/zsh
# Exports the WeChat article figures as 1600px JPGs in ../wechat/images: the deck's slides in the light theme,
# plus the closing maze (src/maze.mjs). The engineer's-notebook illustrations (i1–i5) are generated separately, see wechat/prompts.md.
# Needs Google Chrome. Run from anywhere: zsh src/figures.sh
set -e
here=${0:A:h}
out=$here/../wechat/images
tmp=$(mktemp -d)
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

node "$here/deck/build.mjs" --figures "$tmp"
mkdir -p "$out"

shot() { # html, png, width, height
  "$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=$3,$4 --screenshot="$2" "file://$1" >/dev/null 2>&1
}
jpg() { # png, name, width
  sips -s format jpeg -s formatOptions 85 --resampleWidth $3 "$1" --out "$out/$2.jpg" >/dev/null
}

shot "$tmp/cover-wide.html" "$tmp/cover-wide.png" 1920 817 && jpg "$tmp/cover-wide.png" 00-cover 1600
shot "$tmp/cover-square.html" "$tmp/cover-square.png" 1080 1080 && jpg "$tmp/cover-square.png" 00-cover-square 900

# slide number → file name
typeset -A figs
figs=(02 01-principle 03 02-overflow 04 03-barrel 07 05-three-stages 08 06-pain-sell 09 07-leverage
      10 08-pipelines 11 09-billing 12 10-late-churn 13 11-delivery 14 12-oceans 15 13-not-free 16 14-free 17 15-paid
      18 16-infra)
for n name in ${(kv)figs}; do
  shot "$tmp/fig-$n.html" "$tmp/fig-$n.png" 1920 940 && jpg "$tmp/fig-$n.png" $name 1600
done
node "$here/maze.mjs" "$tmp/maze.html"
shot "$tmp/maze.html" "$tmp/maze.png" 1600 900 && jpg "$tmp/maze.png" i6-maze 1600
rm -rf "$tmp"
ls "$out"
