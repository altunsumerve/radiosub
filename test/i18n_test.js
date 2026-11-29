// RadioSub arayüz dili tutarlılık testi (node ile, tarayıcısız)
const path = require('path'), fs = require('fs');
const root = process.argv[2] || path.join(__dirname, '..');
global.window = {}; global.localStorage = { getItem: () => null, setItem: () => {} };
global.navigator = { languages: ['tr-TR'] };
global.document = { addEventListener: () => {} };
const { LANG_META, STRINGS, GUIDE, GUIDE_TABS, guideHtml } = require(path.join(root, 'js/i18n.js'));
let hata = 0; const fail = m => { hata++; console.log('HATA:', m); };
const langs = LANG_META.map(m => m.code);
if (new Set(langs).size !== langs.length) fail('LANG_META tekrar içeriyor');
const ref = STRINGS.tr, refKeys = Object.keys(ref).sort();
for (const l of langs) {
  if (!STRINGS[l]) { fail(l + ': STRINGS yok'); continue; }
  if (!GUIDE[l]) { fail(l + ': GUIDE yok'); continue; }
  const keys = Object.keys(STRINGS[l]).sort();
  for (const k of refKeys) if (!(k in STRINGS[l])) fail(`${l}: eksik anahtar ${k}`);
  for (const k of keys) if (!(k in ref)) fail(`${l}: fazladan anahtar ${k}`);
  for (const k of refKeys) {
    const a = ref[k], b = STRINGS[l][k];
    if (typeof a !== typeof b) fail(`${l}: ${k} türü farklı`);
    if (typeof b === 'string' && !b.trim()) fail(`${l}: ${k} boş`);
    if (typeof b === 'function') { const out = b('XYZ'); if (!out.includes('XYZ')) fail(`${l}: ${k} argümanı yazmıyor`); }
  }
  for (const tab of GUIDE_TABS) {
    const g = GUIDE[l][tab], r = GUIDE.tr[tab];
    if (!g) { fail(`${l}: kılavuz sekmesi ${tab} yok`); continue; }
    if (g.steps.length !== r.steps.length) fail(`${l}/${tab}: adım sayısı ${g.steps.length} ≠ ${r.steps.length}`);
    if (g.tips.length !== r.tips.length) fail(`${l}/${tab}: ipucu sayısı farklı`);
    const html = guideHtml(g);
    for (const tag of ['strong', 'em', 'a', 'li', 'ol', 'h3', 'p']) {
      const o = (html.match(new RegExp('<' + tag + '[ >]', 'g')) || []).length;
      const c = (html.match(new RegExp('</' + tag + '>', 'g')) || []).length;
      if (o !== c) fail(`${l}/${tab}: <${tag}> dengesiz (${o}/${c})`);
    }
    const izinli = html.replace(/<\/?(strong|em|li|ol|h3)>|<p class="tip">|<\/p>|<a href="http:\/\/websdr\.org" target="_blank" rel="noopener">|<\/a>/g, '');
    if (/[<>]/.test(izinli)) fail(`${l}/${tab}: izinli olmayan HTML`);
    for (let i = 0; i < r.tips.length; i++) {
      const ikonR = r.tips[i].split(' ')[0], ikon = g.tips[i].split(' ')[0];
      if (ikon !== ikonR) fail(`${l}/${tab}: ipucu ${i + 1} simgesi farklı`);
    }
    if (tab === 'auto' && !/35/.test(g.steps[2] + g.steps[5])) fail(`${l}/auto: 35 saniye yazmıyor`);
    if (/30/.test(g.steps.join(' ')) && tab === 'auto') fail(`${l}/auto: eski 30 saniye kalmış`);
  }
  if (!/v1\.1/.test(STRINGS[l]['msg-ready'])) fail(`${l}: sürüm v1.1 değil`);
}
for (const l of Object.keys(STRINGS)) if (!langs.includes(l)) fail(`${l}: LANG_META'da yok`);
// t() ve langName()
const out = window.t('msg-cw-locked', 18); if (!out.includes('18')) fail('t() argüman');
if (window.t('olmayan-anahtar') !== 'olmayan-anahtar') fail('t() bilinmeyen anahtar');
console.log(`${langs.length} dil, ${refKeys.length} metin, ${GUIDE_TABS.length} kılavuz sekmesi; langName(it)=${window.langName('it')}`);
console.log(hata ? `BAŞARISIZ: ${hata} hata` : 'i18n testi: TAMAM');
process.exit(hata ? 1 : 0);
