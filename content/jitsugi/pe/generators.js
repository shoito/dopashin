// 保健体育：心肺蘇生の手順（コマ送り）
const CPR=['周囲の安全を確認','肩をたたいて呼びかけ、反応を確認','反応がなければ大声で助けを呼び、119番通報とAEDを頼む','普段どおりの呼吸があるか確認（10秒以内）','胸骨圧迫（1分間100〜120回、約5cm）','AEDが届いたら電源を入れ、音声に従う','救急隊に引きつぐまで胸骨圧迫を続ける'];
const cprFig=i=>vS(380,40+CPR.length*34,CPR.map((t,k)=>`<g opacity="${k<=i?1:.3}"><circle cx="24" cy="${28+k*34}" r="13" fill="${k===i?'var(--c2,#ff3b5c)':'var(--c,#ffd23f)'}"/>${vT(24,33+k*34,k+1,'text-anchor="middle" font-size="13" font-weight="900" fill="currentColor"')}${vT(44,33+k*34,t.length>24?t.slice(0,24)+'…':t,'font-size="12" font-weight="800" fill="currentColor"')}</g>`).join(''),'心肺蘇生の流れ');
deck('cpr','心肺蘇生の手順',CPR.slice(0,-1).map((t,i)=>['s'+i,()=>V(Q(L(`心肺蘇生の流れで、「${t}」の次に行うことは？`),CPR[i+1],sh(CPR.filter((_,k)=>k!==i+1&&k!==i)).slice(0,3),`<b>${CPR[i+1]}</b>`),{e:vSteps([{s:cprFig(i),c:'今ここ'},{s:cprFig(i+1),c:'次の手順'}])})]));
BVIZ.hoken1=tViz(s=>/熱中症|一酸化炭素|二酸化炭素|下水|適応/.test(s)?'健康と環境':'心身の機能の発達');
BVIZ.hoken2=tViz(s=>/胸骨|AED|止血|RICE|倒れ|人工呼吸/.test(s)?'応急手当':'傷害の防止・災害への備え');
BVIZ.hoken3=tViz(s=>/感染|予防接種/.test(s)?'感染症の予防':/たばこ|ニコチン|喫煙|飲酒|アルコール|薬物/.test(s)?'喫煙・飲酒・薬物乱用の害':'健康な生活と病気の予防');
BVIZ.taiiku=tViz(s=>/オリンピック|理論|支える|準備運動/.test(s)?'体育理論':'種目のルールと技能');
