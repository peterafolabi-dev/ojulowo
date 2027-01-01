// node mkicons.mjs out.js name name ... : one small file of line icons (Lucide, ISC licence)
import fs from 'fs';const[o,...n]=process.argv.slice(2);const D='/home/claude/brands/node_modules/lucide-static/icons/';
const m={};for(const i of n)m[i]=fs.readFileSync(D+i+'.svg','utf8').replace(/[\s\S]*?<svg[^>]*>/,'').replace('</svg>','').replace(/\s*\n\s*/g,'');
fs.writeFileSync(o,`// Icons: Lucide, ISC licence, lucide.dev\nconst IC=${JSON.stringify(m)};const ic=(n,c='')=>\`<svg class="ic \${c}" viewBox="0 0 24 24" aria-hidden="true">\${IC[n]||IC.plug||''}</svg>\`;\n`);
