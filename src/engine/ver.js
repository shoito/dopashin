// ホーム画面のアプリやずっと開いたままのタブは、新しい版が出ても前のページを持ったままになる。
// 画面に戻ってきたとき version.json を見て、新しい版があれば読み直す（問題を解いているとちゅうは読み直さない）
const BUILD='@@BUILD@@',verBase=typeof CONFIG==='undefined'?'':'../';let verT=0;
// 読み直しても変わらないとき（配信が追いついていないなど）に、くり返さないよう、同じ版で読み直すのは1回だけ
function verReload(k,v){try{if(sessionStorage.getItem(k)===v)return false;sessionStorage.setItem(k,v)}catch(e){return false}location.reload();return true}
async function verCheck(){if(!/^https?:$/.test(location.protocol)||BUILD[0]==='@'||Date.now()-verT<6e4)return;verT=Date.now();
 try{const r=await fetch(verBase+'version.json?t='+verT,{cache:'no-store'});if(!r.ok)return;const v=(await r.json()).v;if(!v||v===BUILD)return;if(typeof verBusy==='function'&&verBusy()){verT=0;return}verReload('dopa-ver',v)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});addEventListener('pageshow',()=>setTimeout(verCheck,800));
