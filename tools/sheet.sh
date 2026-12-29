#!/bin/sh
# sheet.sh dir out.jpg cols width : tiles the stills of a folder with their times
d=$1; n=$(ls $d/*.png | wc -l); r=$(( (n + $3 - 1) / $3 )); mkdir -p $d/.t; rm -f $d/.t/*; i=0
for f in $d/*.png; do b=$(basename $f .png | sed 's/^0*\([0-9]\)/\1/'); ffmpeg -v error -y -i $f -vf "scale=$4:-2,drawtext=text='$b':x=8:y=8:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6" $d/.t/$(printf %03d $i).png </dev/null & i=$((i+1)); done; wait
ffmpeg -v error -y -i $d/.t/%03d.png -vf tile=$3x$r -frames:v 1 -q:v 3 $2
