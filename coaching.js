// Each lesson is keyed to the source id. The original 8 lessons keep their own workflow.
const coached=i=>deep[meta[i]?.id]
const batchNo=i=>Math.floor((i-baseSize)/10)+1
const batches=()=>[...new Set(meta.map((_,i)=>coached(i)?'精讲第'+batchNo(i)+'批':'').filter(Boolean))]
function openBatch(n){Object.keys(filters).forEach(k=>filters[k]='');filters.source='精讲第'+n+'批';sheet=0;go(1)}
function coach(){
 const [key,syn,trap,note,other,rewrite,claim,point,why,eg,end]=coached(id)
 const [task,...rest]=note.split('。'),boundary=rest.join('。')
 const r=meta[id], model=[claim,point,why,eg,end], report=r.kind>=4
 const label=report?'补充角度':r.kind===3?'另一方理由':'补充论据'
 const alt=[
 ['只解释这种观点为什么流行，并提出推广方法。','概括现象的背景，把解决方案作为重点。'],
 ['分别列出利弊，无须作整体判断。','把重点放在追溯成因与提出解决方案。'],
 ['分别说明两方面的影响，不判断相对重要性。','比较两边能列举多少条理由，以条数多的一方为结论。'],
 ['论证自己支持的一方，另一方只需提到名称。','完整解释双方理由，让读者自己决定立场。'],
 ['只判断这一现象整体上是积极还是消极。','围绕题目背景讨论两种立场，不分别回应具体问题。'],
 ['只回答第一问，最后重述这一现象。','省去第一问的分析，集中评价这一变化。']
 ][r.kind]
 const guide=details('对照思路 · 两条展开路线','① '+other+'\n② '+point+'\n'+why+'\n\n'+boundary)
 const sample=details('五步示范 · 一种可行的写法',model.map((x,i)=>'<b>'+chain[i]+'</b>　'+x).join('\n\n'))
 const outlineExample=details('参考提纲 · 先自己完成，再比较','开头　'+rewrite+' '+claim+'\n\n'+label+'　'+other+'\n\n重点展开　'+point+' '+why+'\n\n段落回扣　'+end+'\n\n全篇自查　'+note)
 const anchor='<div class=note><b>'+key+'</b>　'+task+'。</div>'
 const contrast='“'+key+'” 可对应 “'+syn+'”。换成 “'+trap+'” 会改变原题的含义。'+boundary
 if(m===0){
 let words=r.prompt.split(/\s+/),pos=r.prompt.toLowerCase().indexOf(key.toLowerCase()),a=r.prompt.slice(0,pos).trim().split(/\s+/).filter(Boolean).length
 let selected=words.slice(a,a+key.split(/\s+/).length).every((w,i)=>d.marks.includes(a+i))
 return '<p>圈出决定论证范围的词，再选出保留题意的读法。</p><div class="english marking">'+words.map((w,i)=>btn(esc(w),'mark('+i+')','tag '+(d.marks.includes(i)?'selected':''))).join(' ')+'</div>'+test('scope','哪种理解保留了原题的要求？',[task+'。',...alt],task+'。'+boundary)+(d.scope===undefined?'':'<p>'+(selected?'已标出本题的关键表达。':'参考标注　'+key+'。也可以保留你圈出的其他词。')+'</p>'+field('审题提醒','把最容易写偏的地方写成一句提醒。'))
 }
 if(m===1)return previous(['审题提醒'])+anchor+field('思路一',r.parts[0])+field('思路二',r.parts[1])+details('第一层提示 · 从谁入手？',r.angles.join('　／　')+'\n改变一个条件，原来的结论还成立吗？')+guide
 if(m===2)return previous(['思路一','思路二'])+anchor+outline.map((k,i)=>field(k,[task,r.parts[0],r.parts[1],'回扣 '+key][i])).join('')+outlineExample
 if(m===3){
 const step=d.level??0
 return '<div class=levels>'+['句子排序','例证辨析','自主展开'].map((x,i)=>btn((i+1)+'　'+x,"flip('level',"+i+")",step===i?'active':'')).join('')+'</div>'+(step===0?sorting():step===1?'<blockquote class=english>'+point+'</blockquote>'+test('example','哪一句展示了这个理由在具体情境下如何起作用？',[eg,why,rewrite],'解释机制　'+why+'\n具体场景　'+eg+'\n回扣判断　'+end):previous([...outline,'思路一','思路二'])+anchor+prompts.map(([t,h],i)=>'<div class=linkstep><span>'+num(i)+'</span><div>'+field(t,h)+'</div></div>').join('')+reflect()+sample+details('检验论证','遮住例子，理由与结论之间还缺哪一步？\n'+boundary))
 }
 if(m===4)return previous(chain)+'<blockquote>'+other+'</blockquote><p>'+(report?'这条思路能回答哪一问？再补充它没有解释的条件。':'先承认这个理由最有说服力的情形，再说明它为什么不足以决定最终判断。')+'</p>'+(report?field('适用范围','说明这条思路能回应题干的哪部分')+field('补充论证','根据题目补完另一问或限定适用情境'):field('让步','明确这个说法在什么条件下成立')+field('反驳','解释为什么这条理由还不足以决定你的判断'))+details('参考回应 · 看清适用范围',boundary+'\n\n'+claim+' '+point+' '+why+'\n'+eg)
 if(m===5)return previous(chain)+'<p>有人用下面的情境作例证。请判断它能支持什么结论。</p><blockquote class=english>'+eg+'</blockquote>'+test('fault','哪一句在解释这个例子的意义，而非重复背景？',[end,rewrite],'背景交代讨论对象，回扣句要解释例子证明了什么。\n推理依据　'+why+'\n回扣　'+end+'\n'+boundary)+field('修改后的论证','写出从案例到结论之间缺失的一步。')
 if(m===6)return '<blockquote class=english>'+key+'</blockquote>'+test('lex','结合原题，哪个替换更准确？',[syn,trap],contrast)+field('造句练习','用新的表达写一句符合原题范围的话。')+details('回到语境',rewrite)
 if(m===7)return previous(['审题提醒','造句练习'])+field('英文改写','用自己的话写出背景，保留 '+key,4)+field('开头回应','另起一句，直接表达立场或回答两问')+details('对照开头 · 区分转述与表态','转述　'+rewrite+'\n\n回应　'+claim+'\n\n'+contrast)
 return work()+details('本题交卷复盘',note+'\n\n找出你的段落里对应 “'+why+'” 的那一句。删掉后，读者还能看懂例子为什么支持论点吗？')+outlineExample+sample
}
function coachNext(){
 const key={0:'scope',5:'fault',6:'lex'}[m]
 if(key&&d[key]!==0)return toast('请先选出正确答案')
 if(!m&&!d.marks.length)return toast('请先标注题干')
 if(m===3&&d.level!==2){
 if(!levelPass())return toast(d.level?'再比较例证和解释':'请排完五句并核对')
 flip('level',(d.level||0)+1);scrollTo(0,0);return}
 if(m===3&&(!d.sorted||!d.seq?.every((v,i)=>v===i)||d.example!==0))return toast('请先完成并答对排序和例证辨析')
 finish()
}
