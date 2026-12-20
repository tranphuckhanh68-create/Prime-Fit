// Sinh tokens.css từ tokens.json. Chạy: node design-tokens/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'));
const PREFIX = '--pf-';
const slug = (s) => s.toLowerCase().replace(/%/g, '').replace(/(\d)px$/, '$1').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Trải cây JSON thành danh sách phẳng: "semantic.text.primary.h1" -> token
const flat = new Map();
(function walk(node, path) {
  if ('$value' in node) return flat.set(path.join('.'), node);
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, [...path, k]);
})(tokens, []);

const aliasOf = (v) => (typeof v === 'string' && v.match(/^\{(.+)\}$/)?.[1]) || null;
const get = (path) => flat.get(path) ?? fail(`Không tìm thấy token "${path}"`);
// Giá trị cuối cùng của token ở một mode (light hoặc dark)
const resolve = (path, mode = 'light') => {
  const t = get(path);
  const v = (mode !== 'light' && t.$extensions?.modes?.[mode]?.$value) || t.$value;
  const a = aliasOf(v);
  return a ? resolve(a, mode) : v;
};
function fail(msg) { throw new Error(msg); }

// Tên biến CSS bỏ tên bộ ở đầu: semantic.text.primary.h1 -> --pf-text-primary-h1
const cssName = (path) => PREFIX + path.split('.').slice(1).map(slug).join('-');

const out = { palette: [], dimension: [], typography: [], semantic: [], component: [] };
const dark = [];
const classes = [];
const seen = new Map();

for (const [path, t] of flat) {
  const set = path.split('.')[0];
  const alias = aliasOf(t.$value);
  if (alias) get(alias);

  const mix = t.$extensions?.mix;
  if (mix) for (const mode of ['light', 'dark']) {
    const want = resolve(aliasOf(mix.color), mode).slice(0, 7) + Math.round(mix.opacity * 255).toString(16).padStart(2, '0');
    const have = mode === 'light' ? t.$value : (t.$extensions?.modes?.dark?.$value ?? t.$value);
    if (want !== have) fail(`${path} (${mode}): ghi ${have} nhưng màu gốc + độ mờ ra ${want}`);
  }
  const d = t.$extensions?.modes?.dark;
  if (d) dark.push(`  ${cssName(path)}: ${d.$value};`);

  if (set === 'text-style') {
    const v = t.$value;
    const family = v.fontFamily.map((f) => (/ /.test(f) ? `"${f}"` : f)).join(', ');
    classes.push(`.pf-${path.split('.').slice(1).map(slug).join('-')} { font: ${v.fontWeight} ${v.fontSize}/${v.lineHeight} ${family}; letter-spacing: ${v.letterSpacing}; }`);
    continue;
  }
  if (set === 'effect') {
    const v = t.$value;
    const shadow = v.shadows.map((s) => `${s.inset ? 'inset ' : ''}${s.offsetX} ${s.offsetY} ${s.blur} ${s.spread} ${s.color}`).join(', ');
    // Figma ghi bán kính blur nền gấp đôi giá trị blur() của CSS. Glass là hiệu ứng riêng của Figma, CSS chỉ làm gần đúng bằng blur nền.
    const r = v.backgroundBlur ?? v.glass;
    const blur = r ? ` backdrop-filter: blur(${parseFloat(r) / 2}px);` : '';
    classes.push(`.pf-effect-${slug(path.split('.')[1])} {${shadow ? ` box-shadow: ${shadow};` : ''}${blur} }`);
    continue;
  }

  const name = cssName(path);
  if (seen.has(name)) fail(`Trùng tên ${name}: ${seen.get(name)} và ${path}`);
  seen.set(name, path);
  const value = alias ? `var(${cssName(alias)})` : Array.isArray(t.$value) ? t.$value.map((f) => (/ /.test(f) ? `"${f}"` : f)).join(', ') : t.$value;
  out[set].push(`  ${name}: ${value};`);
}

const css = `/* Tự sinh từ tokens.json bằng build.mjs. Đừng sửa tay. */\n:root {\n`
  + Object.entries(out).map(([set, l]) => `  /* ${set} */\n${l.join('\n')}`).join('\n\n')
  + `\n}\n\n/* Mode Dark: đặt data-theme="dark" trên <html>. Palette đảo dải màu, semantic và component tự đổi theo. */\n[data-theme="dark"] {\n${dark.join('\n')}\n}\n`
  + `\n/* text-style, effect */\n${classes.join('\n')}\n`;
writeFileSync(new URL('tokens.css', import.meta.url), css);
console.log(`tokens.css: ${seen.size} biến, ${dark.length} biến mode dark, ${classes.length} class`);
