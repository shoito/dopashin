// 高校受験 国語：作文・古文漢文
BVIZ.jsakubun=(q,a,e)=>vSteps([{s:jBig(a.slice(0,24))+`<p class="jline">${e||''}</p>`,c:/作文|原稿|字数|推敲|文体/.test(q)?'条件作文のルール':'古文・漢文の読み方'}]);
