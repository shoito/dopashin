// 高校受験 理科：実験・考察
BVIZ.jjikken=(q,a,e)=>vSteps([{s:`<div style="font-size:clamp(20px,5.5vw,28px);font-weight:900;text-align:center">${a}</div><p class="jline">${e||''}</p>`,c:/対照|条件/.test(q)?'変える条件は1つだけ':/気体|石灰水|線香|マッチ/.test(q)?'気体の確かめ方':/BTB|フェノール|塩化コバルト/.test(q)?'指示薬・検出薬':'実験の基本操作'}]);
