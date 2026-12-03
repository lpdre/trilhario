'use strict';
const assert=require('node:assert/strict'),fs=require('fs');
const css=fs.readFileSync(__dirname+'/../assets/css/trilhario.css','utf8');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const section=css.slice(css.lastIndexOf('/* v100'));
assert.match(css,/--ui-tap:2\.75rem/,'alvos principais com 44 px ao tamanho de letra predefinido');
assert.match(section,/\.v83-strip > button,[\s\S]*?\.v83-arrow\{\s*height:var\(--ui-tap\);min-height:var\(--ui-tap\)/,
 'atalhos e setas das duas faixas ficam à mesma altura');
assert.match(section,/\.v65-toolbar \.switches\.v65-controls\{display:grid;grid-template-columns:minmax\(0,1fr\)\}/,
 'filtros, ordenação e vistas podem usar duas linhas no telemóvel');
const cssVersion=html.match(/assets\/css\/trilhario\.css\?v=(\d+)/);
assert.ok(cssVersion&&Number(cssVersion[1])>=100,'cache CSS actualizado');
assert.ok(html.includes('data-quick-km="40"'),'opção de 40 km continua disponível');
assert.ok(html.includes('id="quickWeekendStrip"'),'atalhos de fim de semana preservados');
console.log('OK: alvos maiores, duas faixas alinhadas e barra adaptável no telemóvel');
