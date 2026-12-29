# PCミッションを、実際の操作と同じ流れで最後までやってみる確認（手元用。npm run build のあとに実行）
# 使い方：python3 tests/pcm_e2e.py   （playwright が必要。ふつうの Chrome を使うときは CHROME=/usr/bin/google-chrome）
# 学校のPC向けの「ダウンロードしたHTML」と同じ file:// で開く。フォルダのドラッグは、ブラウザーの本物のドラッグとして送る
import base64, json, os, shutil, tempfile, zipfile
from playwright.sync_api import sync_playwright

HTML = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dist', 'pc', 'basic.html'))
TMP = tempfile.mkdtemp(prefix='pcm-')
ok = True


def chk(name, cond, info=''):
    global ok
    print('✓' if cond else '✗', name, '' if cond else info)
    ok &= bool(cond)


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    c = b.new_context(viewport={'width': 1280, 'height': 1000}, accept_downloads=True)
    pg = c.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(HTML)
    pg.wait_for_timeout(500)
    cdp = c.new_cdp_session(pg)
    D = lambda: pg.evaluate("JSON.parse(localStorage.getItem('pcquest-v1')||'{}')")
    task = lambda m: D()['pcm'][m]['p']  # 今回のお題
    msg = lambda i=0: pg.evaluate("i=>[...document.querySelectorAll('#pcParts .pcres')][i]?.innerText||''", i)
    won = lambda: pg.evaluate("!!document.querySelector('.pcwin')")
    X = lambda s: pg.click(f'#pcParts [data-x="{s}"]')

    def go(m):
        pg.evaluate("document.querySelector('#tHome').click()")
        pg.click('#tPcm')
        pg.click(f'#pcmL [data-pcm={m}]')
        pg.wait_for_timeout(200)

    def get(i, name):
        with pg.expect_download() as d:
            pg.click(f'[data-pckit="{i}"]')
        f = os.path.join(TMP, name)
        d.value.save_as(f)
        return f

    def drop(path):
        el = pg.locator('.pcdrop').first
        el.scroll_into_view_if_needed()
        r = el.bounding_box()
        for t in ['dragEnter', 'dragOver', 'drop']:
            cdp.send('Input.dispatchDragEvent', {'type': t, 'x': r['x'] + r['width'] / 2, 'y': r['y'] + r['height'] / 2, 'data': {'items': [], 'files': [path], 'dragOperationsMask': 1}})
        pg.wait_for_timeout(400)

    def done(name, wait=900):
        pg.wait_for_timeout(wait)
        chk(name + '：クリア', won(), msg())
        while pg.evaluate("!document.querySelector('#modal').hidden"):
            pg.click('#mOk')
            pg.wait_for_timeout(100)

    # 1. ひみつ基地
    go('himitsu')
    a, m, q = get(0, '手紙.txt'), get(1, '地図.png'), task('himitsu')
    d = os.path.join(TMP, q['dir'])
    os.makedirs(d)
    drop(d)
    chk('空のフォルダは、足りないものを教える', '「地図」が入っていない' in msg() and not won(), msg())
    shutil.copy(a, f"{d}/{q['nm']}")
    shutil.copy(m, f'{d}/地図.png')
    drop(d)
    chk('拡張子が消えていたら教える', '「.txt」まで消えている' in msg(), msg())
    os.rename(f"{d}/{q['nm']}", f"{d}/{q['nm']}.txt")
    drop(d)
    done('ひみつ基地をつくれ')
    go('himitsu')
    q2 = task('himitsu')
    chk('2回目は、お題がかわる', q2 != q, q2)
    e = os.path.join(TMP, 'pick', q2['dir'])
    os.makedirs(e)
    shutil.copy(a, f"{e}/{q2['nm']}.txt")
    shutil.copy(m, f'{e}/地図 (1).png')
    pg.set_input_files('[data-pcpick="0"]', e)
    done('「ここから選ぶ」でも')
    chk('同じ日にやっても、★はふえない', D()['pcm']['himitsu']['n'] == 1)

    # 2. なぞのファイル
    go('nazo')
    raw = open(get(0, 'なぞ.txt'), 'rb').read()
    chk('中身はPNG。メモ帳（シフトJIS）で開くと、手がかりの英語が読める', raw[:8] == b'\x89PNG\r\n\x1a\n' and 'THIS IS A PNG PICTURE' in raw[:300].decode('cp932', 'replace'))
    q = task('nazo')
    pg.fill('[data-pcword]', 'まちがい')
    pg.keyboard.press('Enter')
    chk('合言葉がちがう', 'ちがうみたい' in msg(), msg())
    pg.fill('[data-pcword]', q['a'] + q['b'])
    pg.keyboard.press('Enter')
    done('なぞのファイルの正体')

    # 3. 宝箱
    go('takara')
    z, q, box = get(0, '宝箱.zip'), task('takara'), os.path.join(TMP, '宝箱')
    drop(z)
    chk('ZIPのまま入れたら教える', 'まだZIP' in msg(), msg())
    zf = zipfile.ZipFile(z)
    chk('ZIPがこわれていない', zf.testzip() is None)
    zf.extractall(box)
    drop(box)
    pg.fill('[data-pcword]', q['a'])
    pg.click('[data-pcword2]')
    chk('前半だけ合っていたら教える', '前半は合っている' in msg(1), msg(1))
    pg.fill('[data-pcword]', q['a'] + q['b'])
    pg.click('[data-pcword2]')
    done('宝箱をあけろ')

    # 4. つめて送れ
    go('pack')
    drop(z)
    chk('もとのZIPを入れたら教える', 'もとの宝箱.zip' in msg(), msg())
    memo = f"{box}/{task('pack')['nm']}.txt"
    for text, name in [('', '空のメモ'), ('ありがとう', '')]:
        open(memo, 'w').write(text)
        out = shutil.make_archive(os.path.join(TMP, 'send'), 'zip', TMP, '宝箱')
        drop(out)
        if name:
            chk('メモが空っぽなら教える', '空っぽ' in msg(), msg())
    done('つめて送れ')

    # 5. 分身の術
    go('keys')
    pg.click('.pcka')
    for k in ['a', 'c']:
        pg.keyboard.press('Control+' + k)
        pg.wait_for_timeout(80)
    pg.click('.pckb')
    for k in ['v', 'v', 'v', 'z', 'y', 'a', 'x']:
        pg.keyboard.press('Control+' + k)
        pg.wait_for_timeout(80)
    done('分身の術', 1300)

    # 6. 画面を切りとれ（貼り付けは、画像つきの paste イベントで送る）
    go('shot')
    paste = "b=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0)),d=new DataTransfer();d.items.add(new File([u],'image.png',{type:'image/png'}));document.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}"
    card = pg.locator('.pcstage svg').first
    for full, word in [(True, 'まわりが広い'), (False, '')]:
        card.scroll_into_view_if_needed()
        r = card.bounding_box()
        img = pg.screenshot() if full else pg.screenshot(clip={'x': r['x'] - 10, 'y': r['y'] - 10, 'width': r['width'] + 20, 'height': r['height'] + 20})
        pg.evaluate(paste, base64.b64encode(img).decode())
        pg.wait_for_timeout(400)
        if word:
            chk('画面全部を写したら教える', word in msg(), msg())
    done('画面を切りとれ')

    # 7. 共有の範囲（1回目の場面は決まっている）
    go('share')
    X('w1'), X('k1'), X('go')
    chk('まちがえると、起きることを見せる', '書きかえてしまった' in msg(), msg())
    X('w0'), X('go'), X('next'), X('w1'), X('k0'), X('go'), X('next'), X('w0'), X('k0'), X('go')
    done('共有の範囲をえらべ', 1900)

    # 8. にせもの
    go('fake')
    for i in range(2):
        X('ext')
        for f in pg.evaluate("[...document.querySelectorAll('.pcwf')].filter(x=>/\\.exe$/.test(x.querySelector('b').textContent)).map(x=>x.dataset.f)"):
            pg.click(f'[data-f="{f}"]')
        X('del')
        if i == 0:
            X('next')
    done('にせものを見ぬけ', 1900)

    s = D()
    chk('8つクリア、レアモンスター8体', len([1 for v in s['pcm'].values() if v['n']]) == 8 and sum('-pcm-' in x['seed'] for x in s['mons']) == 8, json.dumps(s['pcm'], ensure_ascii=False))
    pg.evaluate("document.querySelector('#tHome').click()")
    chk('今日はもうやったので、ホームのおすすめには出さない', pg.evaluate("!document.querySelector('.pccard')"))
    chk('エラーなし', not errs, errs)
    b.close()
shutil.rmtree(TMP, ignore_errors=True)
print('ALL OK' if ok else 'FAILED')
raise SystemExit(0 if ok else 1)
