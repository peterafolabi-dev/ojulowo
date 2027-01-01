#!/bin/bash
# serve.sh slug "Name" key themeHex fontpkg Family icons... : finishes a service brand. Its own files are index.html, app.js, style.css, icon.svg
K=/home/claude/tools/kit;S=$1;N=$2;C=$4;F=$5;cd /home/claude/tools/$S||exit 1
python3 $K/webfont.py $F wght $F;python3 $K/css.py $6 $F|sed 's/@font-face{font-family:PaperFont.*//'>base.css;cat $K/land.css $K/serve.css>>base.css
cp $K/{ui.js,money.js} .;cp ../load-and-light/vercel.json .;node $K/mkicons.mjs icons.js x plus minus check chevron-down ${@:7}
P="";if grep -q 'Paper\.' app.js;then cp $K/{paper.js,jspdf.js,pdf-r.ttf,pdf-b.ttf} .;cat>>base.css<<<"@font-face{font-family:PaperFont;src:url(pdf-r.ttf);font-weight:400}@font-face{font-family:PaperFont;src:url(pdf-b.ttf);font-weight:700}";P=",'paper.js','jspdf.js','pdf-r.ttf','pdf-b.ttf'";fi
(echo "const SHOP={key:'$3',name:'$N',open:false,whatsapp:''};";cat $K/serve.js)>serve.js
sed -E "s/'lal-2'/'$3-${V:-1}'/;s/F=\[.*\];/F=['index.html','app.js','serve.js','ui.js','money.js','icons.js','base.css','style.css','icon.svg','$F.woff2','naira-400-$F.woff2','naira-700-$F.woff2'$P];/" ../load-and-light/sw.js>sw.js
echo "{\"name\":\"$N\",\"short_name\":\"$N\",\"start_url\":\"index.html\",\"display\":\"standalone\",\"background_color\":\"#FFFFFF\",\"theme_color\":\"$C\",\"icons\":[{\"src\":\"icon.svg\",\"sizes\":\"any\",\"type\":\"image/svg+xml\"},{\"src\":\"icon-512.png\",\"sizes\":\"512x512\",\"type\":\"image/png\"},{\"src\":\"icon-192.png\",\"sizes\":\"192x192\",\"type\":\"image/png\"}]}">app.webmanifest
