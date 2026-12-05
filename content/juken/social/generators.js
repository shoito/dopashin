// 高校受験 社会：資料・融合
BVIZ.jshiryo=(q,a,e)=>vSteps([{s:`<div style="font-size:clamp(20px,5.5vw,28px);font-weight:900;text-align:center">${a}</div><p class="jline">${e||''}</p>`,c:/古い順/.test(q)?'年代を書き出してから並べる':/資料|割合|ピラミッド|雨温図/.test(q)?'資料はタイトル・単位から':'地理・歴史・公民をつなげて考える'}]);
