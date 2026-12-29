// PCミッションの道具（src/engine/pcm.js）とミッションの中身（missions.js）の確認
//  - 作ったZIPが正しい形か（Node の zlib で中身まで取り出してくらべる）
//  - Windows で作ったZIP（名前がシフトJISのもの・UTF-8のもの）の目次を読めるか
//  - ミッションごとに、お題・手順・判定がそろっているか
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { inflateRawSync, deflateRawSync, crc32 } from 'node:zlib';
import { courses, hasMissions, subjectScript, ROOT } from '../scripts/lib.mjs';

let bad = 0;
const ok = (name, c, x = '') => { if (!c) { bad++; console.error(`✗ ${name}${x === '' ? '' : `: ${typeof x === 'string' ? x : JSON.stringify(x)}`}`); } };
const src = readFileSync(ROOT + '/src/engine/pcm.js', 'utf8'), cut = (a, b) => src.slice(src.indexOf(a), src.indexOf(b));
const T = new Function(cut('// ----- ファイルを作る', '// ----- 画面') + '\nreturn{pcZip,pcToc,pcTxt,pcBmp,pcPng,pcCrc,pcU8,pcFile};')();
const u8 = async b => new Uint8Array(await b.arrayBuffer());

// ---------- 作ったZIP ----------
const files = [{ n: 'よんでね.txt', d: T.pcTxt('こんにちは\n2行目') }, { n: 'あか/前半.txt', d: T.pcTxt('さくら') }, { n: '絵.bmp', d: new Uint8Array(200000).fill(7) }, { n: 'から.txt', d: new Uint8Array(0) }];
const zip = await u8(await T.pcZip(files)), dv = new DataView(zip.buffer);
ok('CRCの計算', files.every(f => T.pcCrc(f.d) === crc32(f.d)));
const toc = T.pcToc(zip.buffer);
ok('目次の名前と大きさ', JSON.stringify(toc.map(f => [f.p, f.s])) === JSON.stringify(files.map(f => [f.n, f.d.length])), toc);
let off = 0;
for (const f of files) {
  ok('ローカルヘッダー ' + f.n, dv.getUint32(off, true) === 0x04034b50 && dv.getUint16(off + 6, true) === 0x800);
  const m = dv.getUint16(off + 8, true), cs = dv.getUint32(off + 18, true), nl = dv.getUint16(off + 26, true), body = zip.subarray(off + 30 + nl, off + 30 + nl + cs), raw = m === 8 ? inflateRawSync(body) : Buffer.from(body);
  ok('中身がもとにもどる ' + f.n, Buffer.compare(raw, Buffer.from(f.d)) === 0); off += 30 + nl + cs;
}
ok('くり返しの多いファイルは、うんと小さくなる', zip.length < 3000, zip.length);
ok('メモは、BOMつき・CRLF（メモ帳で文字化けしない）', files[0].d[0] === 0xef && Buffer.from(files[0].d).includes('\r\n'));

// ---------- Windows で作ったZIP ----------
// シフトJISのバイトは手で書く（Node では書き出せないため）：宝箱/返事.txt、表/ソ.txt（「表」「ソ」は2バイト目が \ と同じ 0x5C）
const sj = { '宝箱/返事.txt': [0x95, 0xf3, 0x94, 0xa0, 0x2f, 0x95, 0xd4, 0x8e, 0x96, ...Buffer.from('.txt')], '表/ソ.txt': [0x95, 0x5c, 0x2f, 0x83, 0x5c, ...Buffer.from('.txt')] };
function winZip(list, flag) {
  const out = [], cen = []; let o = 0;
  for (const [nb, d] of list) {
    const c = deflateRawSync(d), h = Buffer.alloc(26); [20, flag, 8, 0, 0x5a21].forEach((v, i) => h.writeUInt16LE(v, i * 2)); h.writeUInt32LE(crc32(d), 10); h.writeUInt32LE(c.length, 14); h.writeUInt32LE(d.length, 18); h.writeUInt16LE(nb.length, 22);
    const e = Buffer.alloc(14); e.writeUInt32LE(o, 10); out.push(Buffer.from('PK\x03\x04'), h, nb, c); cen.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), h, e, nb); o += 30 + nb.length + c.length;
  }
  const C = Buffer.concat(cen), end = Buffer.alloc(18); end.writeUInt16LE(list.length, 4); end.writeUInt16LE(list.length, 6); end.writeUInt32LE(C.length, 8); end.writeUInt32LE(o, 12);
  return Buffer.concat([...out, C, Buffer.from('PK\x05\x06'), end]);
}
const ab = b => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), body = Buffer.from('thanks');
ok('シフトJISの名前（目印なし）', JSON.stringify(T.pcToc(ab(winZip(Object.values(sj).map(b => [Buffer.from(b), body]), 0))).map(f => f.p)) === JSON.stringify(Object.keys(sj)));
ok('UTF-8の名前（目印つき）', T.pcToc(ab(winZip([[Buffer.from('宝箱/返事.txt'), body]], 0x800)))[0].p === '宝箱/返事.txt');
ok('UTF-8の名前（目印なし）', T.pcToc(ab(winZip([[Buffer.from('宝箱/返事.txt'), body]], 0)))[0].n === '返事.txt');
ok('\\ で区切った名前', T.pcToc(ab(winZip([[Buffer.from('宝箱\\返事.txt'), body]], 0x800)))[0].p === '宝箱/返事.txt');
ok('Mac のおまけのファイルは数えない', T.pcToc(ab(winZip([[Buffer.from('__MACOSX/._a.txt'), body], [Buffer.from('a.txt'), body]], 0x800))).length === 1);
ok('ZIPではないもの', T.pcToc(new ArrayBuffer(10)) === null && (await T.pcFile(new File(['PKだけど、ZIPじゃない'], 'a.zip'))).kind === 'file' && (await T.pcFile(new File([zip], '宝箱.zip'))).kind === 'zip');

// ---------- 画像 ----------
const cv = (w, h) => ({ width: w, height: h, getContext: () => ({ getImageData: () => ({ data: Uint8ClampedArray.from({ length: w * h * 4 }, (_, i) => i % 251) }) }) }), bmp = T.pcBmp(cv(5, 3)), bv = new DataView(bmp.buffer);
ok('BMPの大きさ', bmp.length === 54 + 16 * 3 && bv.getUint32(2, true) === bmp.length && bv.getInt32(18, true) === 5 && bv.getInt32(22, true) === 3);
ok('BMPの色（左下が最初・BGRの順）', bmp[54] === (2 * 5 * 4 + 2) % 251 && bmp[56] === (2 * 5 * 4) % 251);
const png1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'), png = Buffer.from(await T.pcPng({ toBlob: f => f(new Blob([png1])) }, 'THIS IS A PNG PICTURE'));
ok('PNGに手がかりの英語が入る', png.subarray(0, 33).equals(png1.subarray(0, 33)) && png.toString('latin1', 37, 41) === 'tEXt' && png.includes('THIS IS A PNG PICTURE') && png.readUInt32BE(33) === 29 && png.readUInt32BE(41 + 29) === crc32(png.subarray(37, 41 + 29)) && png.subarray(74).equals(png1.subarray(33)));

// ---------- ミッションの中身 ----------
for (const c of courses()) for (const s of c.subjects) {
  if (!hasMissions(c.id, s)) continue;
  const ctx = vm.createContext({ console }); vm.runInContext(subjectScript(c.id, s) + '\n;const esc=x=>x,kn=x=>x;globalThis.__={M:MISSIONS,W};', ctx);
  const { M, W } = ctx.__, at = m => `${c.id}/${s} ミッション ${m.id}`, svg = v => /^<svg[\s\S]*<\/svg>$/.test(v), clean = v => typeof v === 'string' && v && !/undefined|NaN|\[object/.test(v);
  ok('ミッションのIDが重ならない', new Set(M.map(m => m.id)).size === M.length);
  for (const m of M) {
    ok(at(m), clean(m.t) && clean(m.s) && clean(m.after) && m.min > 0 && W.some(w => w.id === m.w) && svg(m.ic()) && svg(m.pic()) && m.parts.length, '題・説明・ワールド・絵のどれかがない');
    let p = m.gen ? m.gen({}, 0) : {};
    for (let k = 0; k < 60; k++) {
      const o = p; p = m.gen ? m.gen(o, 1) : {};
      const kit = m.kit ? m.kit(p) : [], steps = m.steps ? m.steps(p) : [];
      ok(at(m), clean(m.goal(p)) && kit.every(([n, i, f]) => clean(n) && svg(i()) && typeof f === 'function') && steps.every(([t, f]) => clean(t) && (!f || (svg(f()) && clean(f())))), 'めあて・材料・手順の形が不正');
      for (const q of m.parts) ok(at(m), q.ui || (q.type === 'word' && clean(q.t) && clean(q.ans(p)) && (!Object.keys(o).length || q.ans(o) !== q.ans(p))) || (q.type === 'drop' && clean(q.ask(p)) && svg(q.ic())) || (q.type === 'paste' && clean(q.card(p))), '判定の形が不正、または合言葉が前と同じ');
      // 何も入っていないものを入れても、合格にならない
      for (const q of m.parts) if (q.type === 'drop') for (const kind of ['file', 'dir', 'zip']) ok(at(m), q.check({ kind, name: 'から', size: 1, files: [] }, p, {}).some(x => !x[0] && clean(x[2])), `${kind} が空でも合格してしまう`);
    }
  }
  console.log(`✓ ${c.id}/${s}  PCミッション ${M.length} 本`);
}
if (bad) { console.error(`\nPCミッション：${bad} 件の問題`); process.exit(1); }
console.log('PCミッションの道具もOK');
