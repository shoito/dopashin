// 英語 中3 ミニレッスン
const LB3=(parts,j)=>vSteps([{s:eBl(parts)+(j?eJ(j):''),c:'色のついたブロックに注目'}]);
lesson('perf',{p:['現在完了：have / has ＋ 過去分詞','継続（for・since）、経験（ever・never・〜 times）、完了（just・already・yet）','過去を表す語（yesterday・ago）とはいっしょに使えない'],q:'私は3年間ここに住んでいます。',a:'I <b>have lived</b> here <b>for</b> three years.',v:LB3([['I','S'],['have lived','H','hot'],['here','N'],['for three years','W','hot']],'継続')});
lesson('puse',{p:['for・since・How long → 継続','ever・never・once・twice → 経験','just・already・yet → 完了'],q:'I have just eaten lunch.',a:'just → <b>完了</b>'});
lesson('pprog',{p:['have been ＋ 〜ing ＝ ずっと〜し続けている（動作の継続）','状態（know・live など）はふつう現在完了','How long have you been 〜ing?'],q:'2時間ずっと走っている',a:'I <b>have been running</b> for two hours.'});
lesson('pp3',{p:['過去分詞は現在完了・受け身・分詞で使う','ABC 型（write-wrote-written）は特に注意','be ─ was / were ─ been'],q:'see の過去分詞',a:'<b>seen</b>'});
lesson('bunshi',{p:['〜ing ＋ 語句：〜している（名詞）','過去分詞 ＋ 語句：〜された（名詞）','分詞1語なら名詞の前（a sleeping baby）'],q:'あそこで歌っている女の子',a:'the girl <b>singing</b> over there',v:LB3([['the girl','N'],['singing over there','G','hot']])});
lesson('kankei',{p:['人 → who、もの・動物 → which、どちらも that','主格：名詞 ＋ who / which ＋ 動詞','目的格：名詞 ＋ that ＋ 主語 ＋ 動詞（省略できる）'],q:'私が昨日買った本',a:'the book <b>(that) I bought</b> yesterday',v:LB3([['the book','N'],['that','C','hot'],['I bought yesterday','N']])});
lesson('join',{p:['2つの文で同じものを指す語を見つける','2つ目の文の代名詞を who / which / that にかえる','説明する名詞のすぐ後ろに入れる'],q:'I have a friend. + She lives in Kobe.',a:'I have a friend <b>who lives</b> in Kobe.'});
lesson('kansetsu',{p:['疑問詞 ＋ 主語 ＋ 動詞（ふつうの文の語順）','do / does / did は使わない（where she lives）','疑問詞がないときは if ＝ 〜かどうか'],q:'彼がどこに住んでいるか知っていますか。',a:'Do you know <b>where he lives</b>?',v:LB3([['Do you know','N'],['where','R','hot'],['he','S'],['lives','V']])});
lesson('genkei',{p:['want / tell / ask ＋ 人 ＋ to 〜','let / make / help ＋ 人 ＋ 動詞の原形','too 〜 to …（〜すぎて…できない）、so 〜 that …'],q:'私に手伝わせてください。',a:'<b>Let me help</b> you.'});
lesson('katei',{p:['I wish ＋ 過去形：〜ならいいのに','If ＋ 過去形, 主語 ＋ would / could ＋ 原形','be動詞は were がふつう（If I were you）'],q:'もし鳥なら飛べるのに。',a:'If I <b>were</b> a bird, I <b>could</b> fly.',v:LB3([['If I','N'],['were','K','hot'],['a bird,','N'],['I','S'],['could','M','hot'],['fly','V']])});
lesson('slisten3',{p:['have ＋ 過去分詞、who / which に注意して聞く','時を表す語（since・for）をヒントに','聞いたあと声に出してまねする'],q:'I have been to Kyoto twice.',a:'「京都に2回行ったことがある」（経験）'});
for(const[id,name]of WCAT3)lesson(id,{p:['日本語 → 英語は、声に出しながらつづりを書く','熟語はかたまりで覚える','例文の中で使ってみる'],q:`${name}`,a:'1日10語ずつ、くり返し出るまで続けよう'});
lesson('talk3',{p:['申し出：Shall I 〜? / Would you like me to 〜?','意見：I think (that) 〜. I have two reasons. First, 〜.','グラフ：The graph shows 〜.'],q:'窓を開けましょうか',a:'<b>Shall I open the window?</b>'});
lesson('svoo3',{p:['SVOC：make ＋ 人 ＋ 形容詞（〜を…にする）','keep / find / call ＋ O ＋ C','SVOO：tell / show ＋ 人 ＋ that / what 〜'],q:'その知らせで幸せになった',a:'The news <b>made me happy</b>.'});
lesson('read3',{p:['仮定法・関係代名詞・間接疑問など3年の文法が設問のカギ','I think 〜 / 最後の文で主張をつかむ','根拠の文を見つけてから選ぶ'],q:'I wish everyone joined.',a:'みんなが参加<b>してくれたらいいのに</b>（実際はしていない）'});
lesson('futei3',{p:['It is 〜 (for 人) to …：（人にとって）…することは〜だ','want / tell / ask 人 to …、let / help 人 ＋ 原形','間接疑問：Do you know where he lives?（疑問詞＋主語＋動詞）'],q:'私に部屋をそうじしてほしい',a:'She wants <b>me to clean</b> my room.'});
lesson('katei3b',{p:['I wish ＋ 過去形：〜ならいいのに（実際はちがう）','If ＋ 主語 ＋ 過去形, 主語 ＋ would / could ＋ 原形','be動詞はふつう were'],q:'もし私が鳥なら',a:'If I <b>were</b> a bird, …'});

lesson('speak3',{p:['🔊 お手本を聞いてから、🎤 をおして英語で言う','聞きとれた単語は緑、ちがった単語は赤で表示','80%以上で合格。赤い単語だけもう一度まねしよう'],q:'英語を言うときのコツ',a:'<b>まず聞いて、まねして、大きな声で</b>',v:wFig([['お手本を聞く','🔊 ゆっくりでもOK'],['まねして言う','🎤 をおしてはっきり'],['赤い単語を確認','聞きまちがえやすい音に注意'],['もう一度','3回までチャレンジ']],'スピーキングの手順')});
