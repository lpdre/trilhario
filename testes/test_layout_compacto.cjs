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
const redesign=css.slice(css.lastIndexOf('/* v101'));
assert.match(redesign,/--ui-tap:2\.875rem/);
assert.match(redesign,/@media\(min-width:1050px\)\{\s*#listView\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(redesign,/#listView\{display:grid;grid-template-columns:minmax\(0,1fr\)/);
assert.match(redesign,/toolbar-sort\.v65-sort select\{\s*position:static;inset:auto;opacity:1/);
assert.match(html,/<h1 id="agendaTitle">Agenda de caminhadas<\/h1>/);
assert.match(html,/id="journeyTitle"/);
assert.match(html,/id="agendaResultCount" role="status"/);
assert.match(html,/trilhario\.css\?v=102/);
const photoLayout=css.slice(css.lastIndexOf('/* v102'));
assert.match(photoLayout,/grid-template-areas:"photo" "title" "details"/);
assert.match(photoLayout,/grid-template-areas:"title photo" "details photo"/);
assert.match(photoLayout,/#filterPanel\{grid-column:1/);
console.log('OK: layout adaptável, ordenação legível no telemóvel e organização da agenda');
