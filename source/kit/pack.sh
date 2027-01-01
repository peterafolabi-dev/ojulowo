#!/bin/bash
# pack.sh slug "Name" key price themeHex : copies the engine into a brand and writes the small files
K=/home/claude/tools/kit;S=$1;N=$2;cd /home/claude/tools/$S||exit 1
sed -i "s#<link rel=.stylesheet. href=.land.css.><link#<link rel=\"stylesheet\" href=\"base.css\"><link rel=\"stylesheet\" href=\"land.css\"><link#;s#\(href=.base.css.>\)<link rel=.stylesheet. href=.base.css.>#\1#" index.html
cp $K/{land.js,land.css,ui.js,paper.js,flow.js,money.js,maker.js,maker.css,jspdf.js,pdf-r.ttf,pdf-b.ttf} .;cp ../load-and-light/vercel.json .
[ -f view.js ]&&cp $K/{qr.js,link.js} .
(echo "// To open payment, set open to true and fill bank and whatsapp.";echo "const PAY={product:'$S',name:'$N',open:false,price:$4,bank:'',whatsapp:''};";cat $K/pay-core.js)>pay.js
sed "s/Signed and Stamped/$N/g" ../signed-and-stamped/owner.html>owner.html;sed -i "s#<link rel=.stylesheet. href=.style.css.>#<link rel=\"stylesheet\" href=\"base.css\"><link rel=\"stylesheet\" href=\"style.css\">#" owner.html
[ -f view.js ]&&LK='<script src="qr.js"></script><script src="link.js"></script>'&&LS=",'qr.js','link.js'"
F=$(ls *.woff2|sed "s/.*/'&'/"|paste -sd,)
sed -E "s/'lal-2'/'$3-${V:-1}'/;s/F=\[.*\];/F=['app.html','app.js','maker.js','sample.js','base.css','maker.css','flow.js','paper.js','money.js','ui.js','icons.js','pay.js','style.css',$F,'pdf-r.ttf','pdf-d.ttf','pdf-b.ttf','jspdf.js','icon.svg'$LS];/" ../load-and-light/sw.js>sw.js
echo "{\"name\":\"$N\",\"short_name\":\"$N\",\"start_url\":\"app.html\",\"display\":\"standalone\",\"background_color\":\"#FFFFFF\",\"theme_color\":\"$5\",\"icons\":[{\"src\":\"icon.svg\",\"sizes\":\"any\",\"type\":\"image/svg+xml\"},{\"src\":\"icon-512.png\",\"sizes\":\"512x512\",\"type\":\"image/png\"},{\"src\":\"icon-192.png\",\"sizes\":\"192x192\",\"type\":\"image/png\"}]}">app.webmanifest
cat > app.html <<H
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>$N</title><meta name="theme-color" content="$5"><link rel="icon" href="icon.svg"><link rel="manifest" href="app.webmanifest"><link rel="stylesheet" href="base.css"><link rel="stylesheet" href="maker.css"><link rel="stylesheet" href="style.css"></head><body>
<script src="icons.js"></script><script src="ui.js"></script><script src="money.js"></script><script src="paper.js"></script><script src="flow.js"></script><script src="pay.js"></script>$LK<script src="app.js"></script><script src="sample.js"></script><script src="maker.js"></script></body></html>
H
