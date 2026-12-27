// 针对每道题的思考练习。索引与 data.js 一致。
const drills=[
['预算相同的人，购买的商品会因年龄而异。','预算相同的两位顾客，一位为新生儿买推车，另一位为退休旅行买背包。','年轻人常在网上下单，老年人更喜欢到店挑选。','题干中的论点比较商品类别。干扰项改成了购物渠道。','不过，年龄也会影响人们是否爱逛街。','补充了另一个因素，却没说收入的解释力在哪里受限。','主要问题是没有列出哪些平台最受青少年欢迎。','只要补充老年人的网购频率，就能证明年龄比其他因素更重要。','把年龄与收入放在同一个购买决定中比较，你会选哪个维度？','消费需求','购买渠道'],
['基础教育能降低求职门槛。','识字后，一名求职者能看懂仓库安全说明，符合了入职要求。','免除学费后，家庭可以省出钱购买食物。','省钱能支持减贫，却没有说明读写能力如何帮助就业。','但是，受过教育的人通常也更重视健康。','换到了健康话题，没有说明识字为什么未必足以改善收入。','应把免费教育的受益人群扩大到所有国家。','只要再举一个教育能减贫的例子，就能证明它最有效。','如果当地没有岗位，识字之后还缺哪一步？','基础技能','岗位供应'],
['尝试新事物能培养可迁移的技能。','一次活动招募没达到预期，但组织者学到的谈判技巧后来帮他争取到客户。','尝试创业的年轻人最终获得了一笔投资。','投资体现资金回报，不能直接说明技能如何迁移到另一个场景。','可是成功者往往比别人更愿意冒险。','成功者的态度不能回应失败的代价。可以讨论可承受的损失与长期收益。','只需补充一个工作中冒险带来加薪的案例。','既然问的是利弊，就不该给出哪边更重要的结论。','哪些损失难以挽回？工作之外也能找到相同的权衡吗？','职业发展','个人生活'],
['长时间使用手机会挤占线下互动。','每天放学后刷视频到晚饭，孩子错过了原本和邻居玩球的时间。','学习软件能让孩子随时查询陌生词汇。','第二种用途说明手机可以辅助学习，没呈现线下互动被取代的过程。','不过，手机上的学习材料也很多。','这仍在支持原来的理由。应区分能接触学习材料与实际花在学习上的时间。','只需解释家长为什么不限制手机。','只需把建议的执行人由家长改成学校。','第一个问题回答为什么，第二个问题要用什么标准评价？','使用动机','影响判断'],
['跨国流动可以让专业人士接触新的技术。','工程师加入海外团队，学会了原单位尚未引进的检测方法。','一位医生出国后，月薪比原来高了三成。','涨薪说明经济收益，无法直接证明获得了新技术。','但海外的工资可能更高。','个人收入没有回应公共资金的回报。更有力的回应会提出另一种回报机制。','只需把医生的例子换成工程师。','补充培训费用的金额就能确定应该在哪个国家工作。','培训国、出生国和就业国是否一定相同？','公共投入','职业自由'],
['完全替代常规就诊可能使跟进中断。','有人改用其他疗法后不再参加原先约好的复查。','有人继续定期复查，同时尝试其他疗法。','后一个场景保留了常规就诊，描述的是补充，偏离了 instead of。','可是有人也喜欢自己做选择。','这句话重复了原来的理由。需要解释自主选择为何不必以放弃常规就诊为代价。','应补充更多人使用两种方式的例子。','主要问题是没有比较不同替代疗法的价格。','题目中的 instead of 排除了哪些场景？','自主选择','持续跟进'],
['协调各科作业量可以减少熬夜。','老师错开三个项目的截止日期，学生不再需要同一晚赶完全部作业。','老师安排课间活动，让孩子短暂放松。','课间活动可能改善专注，但没有回应作业集中引起的熬夜。','然而学生都应该在课堂上认真听讲。','提出要求不等于解决练习量减少的担忧。可以区分重复练习与必要练习。','只要把换课桌改成换教室就能回应熬夜问题。','缺少的是注意力不集中造成的长期后果。','对策切断了原因链中的哪一环？','睡眠不足','作业安排'],
['铁路能缓解拥挤通勤线路的压力。','新通勤列车开通后，原本各自开车的乘客可以搭同一班车进城。','长途列车让旅客在假期更方便地跨省旅游。','两者都与铁路相关，只有通勤案例解释了高峰期道路压力如何下降。','可是高铁旅行比坐汽车舒服。','乘坐体验并未回应覆盖范围。需要说明哪类地区值得优先考虑运力。','只需给出每节列车车厢的准确座位数。','题目只要求列举铁路的优点，不需要与公路比较。','在人口稀疏的地区，同一条理由还成立吗？','线路覆盖','高峰运力']
]
const prompts=[
['立场','对题目的直接判断'],['论点','最能支持判断的一条理由'],['解释','写出原因与结果之间的中间步骤'],['举例','给出一个能看见上述过程的场景'],['总结','这说明了什么？回到题目限定']
]
const tasks=[
'明确比较年龄与其他因素，说明自己同意到什么程度。','区分有效与最有效，并保留国家范围及年限上限。','兼顾职业和个人生活，比较收益与代价的相对分量。','分别交代长时间使用的原因、你对影响的判断。','解释双方理由，也让读者看见你的个人判断。','评价用其他方式取代原有做法的趋势。','每条措施都要回应一个具体成因。','比较两类公共投入，说明在哪些条件下优先。'
]
const stems=[
['判断','年龄与其他因素哪个影响更大？','用购买对象或购买渠道做比较。','更换一个维度，检验判断是否仍然成立。'],
['判断','是否为最有效的减贫方式？','基础技能怎样转化为收入？','换一种措施，用同一标准比较成效。'],
['权衡','你认为哪一边更重要？','职业风险有哪些回报与代价？','私人生活中如何权衡？'],
['双问','用一句话概括成因与评价。','为什么一看就停不下来？','这个趋势带来什么影响？你如何评价？'],
['双边','简述争议并表态。','为什么有人要求在培训国工作？','为什么支持自由选择？你更认同哪边？'],
['评价','总体是积极还是消极？','有什么可能的好处？','取代常规就诊有什么代价？'],
['对策','概括课堂注意力问题。','列出原因及造成分心的过程。','针对每个原因给出措施和作用机制。'],
['判断','支持哪一种资金分配方式？','分析适合铁路投入的条件。','与公路投入相比，结论受哪些条件限制？']
]
function saveAndDraw(){save();render()}
function flip(k,v){d[k]=v;saveAndDraw()}
function newOrder(n){
 let a=Array.from({length:n},(_,i)=>i)
 for(let i=n-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 if(n>2&&a.every((v,i)=>v===i))a.push(a.shift())
 return a
}
function order(k,n){if(!d[k]){d[k]=newOrder(n);save()}return d[k]}
function test(k,question,opts,expl){
 let ans=d[k],checked=ans!==undefined
 return '<h3 class="question">'+question+'</h3>'+order('mix'+k,opts.length).map((v,i)=>btn('<span>'+String.fromCharCode(65+i)+'</span>'+opts[v],'pickTest(\''+k+'\','+v+')','choice '+(v===ans?(ans===0?'good':'bad'):''))).join('')+(checked?'<div role=status class="note '+(ans===0?'good':'bad')+'"><b>'+(ans===0?'抓住了关键':'再比较一次')+'</b>　'+expl+'</div>':'')
}
function pickTest(k,v){d[k]=v;grade(v===0)}
function reorder(i){
 let seq=d.seq||=[]
 if(i===-1){d.seq=[];d.shuffle=newOrder(5)}
 else if(seq.includes(i))seq.splice(seq.indexOf(i),1)
 else seq.push(i)
 delete d.sorted;delete d.done[3];saveAndDraw()
}
function sortCheck(){if(d.seq?.length!==5)return toast('还没排完五句');d.sorted=true;grade(d.seq.every((v,i)=>v===i))}
function sorting(){
 let seq=d.seq||[],lines=coached(id)?coached(id).slice(6):q[16].split('|'),error=seq.findIndex((v,i)=>v!==i)
 return '<p>按顺序点选五个句子，组成一个完整段落。点击已选句可撤回。</p><div class=sorter>'+seq.map((v,i)=>btn('<b>'+num(i)+'　'+chain[i]+'</b>'+lines[v],'reorder('+v+')','sorted '+(d.sorted&&i===error?'bad':''))).join('')+(seq.length<5?'<div class=slot>下一步　'+chain[seq.length]+' · '+prompts[seq.length][1]+'</div>':'')+'</div>'+order('shuffle',5).filter(i=>!seq.includes(i)).map(v=>btn(lines[v],'reorder('+v+')','choice sentence')).join('')+'<div class="line wrap">'+primary('核对顺序','sortCheck()')+btn('重新打乱','reorder(-1)')+'</div>'+(d.sorted?'<div class="note '+(error<0?'good':'bad')+'">'+(error<0?'顺序正确。再读一遍，留意解释如何把理由带到具体场景。':'先看第 '+(error+1)+' 句。这里要写「'+chain[error]+'」，你选的句子更像「'+chain[seq[error]]+'」。')+'</div>':'')
}
function chainLab(){
 let step=d.level??0,a=drills[id]
 return '<div class=levels>'+['句子排序','例证辨析','自主展开'].map((s,i)=>btn((i+1)+'　'+s,'flip(\'level\','+i+')',i===step?'active':'')).join('')+'</div>'+
 (step===0?sorting():step===1?'<blockquote>'+a[0]+'</blockquote>'+test('example','哪一个例子能直接支撑这个论点？',[a[1],a[2]],a[3]):previous(outline)+'<p>选择自己的论点。先用中文理清因果，也可以直接用英文。</p>'+prompts.map(([t,h],i)=>'<div class=linkstep><span>'+num(i)+'</span><div>'+field(t,h)+'</div></div>').join('')+reflect()+details('对照示范 · 这是一种可行的顺序',q[16].split('|').map((v,i)=>chain[i]+'　'+v).join('\n\n'))+details('检查我的逻辑链',a[8]+'\n把举例一句遮住，解释本身是否仍然成立？'))
}
function guideIdea(){let a=drills[id];return '<p>先写两个能分别展开的想法。选择一个角度，看看能否引出新的理由。</p><div class="line wrap">'+['个人','社会','短期','长期'].map((s,i)=>btn(s,'flip(\'lens\','+i+')',d.lens===i?'soft selected':'soft')).join('')+'</div>'+(d.lens!==undefined?'<div class=note>'+['谁的日常选择发生了改变？为什么？','谁获得好处、谁承担成本？','最先发生的变化是什么？','一年后，影响还会持续吗？'][d.lens]+'</div>':'')+field('思路一','用一句话写清对象和变化')+field('思路二','换一个角度，避免重复')+'<br>'+(d.hint?'<div class=note>'+q[6]+(d.hint>1?'\n'+q[7]:'')+'</div>':'')+(d.hint===2?'':btn(d.hint?'查看参考方向':'给我一点提示','hint()'))+details('检验两个想法','如果可以用“因此”把两个理由连成一句话，试试将它们合并。\n'+a[8])}
function position(){let s=stems[id];return '<div class=note>'+tasks[id]+'</div>'+previous(['思路一','思路二'])+(q[2]==='同意与否'?'<div class="line wrap">'+['同意','部分同意','不同意'].map((v,i)=>btn(v,'setStance('+i+')','soft '+(d.stance===v?'selected':''))).join('')+'</div>':'')+outline.map((k,i)=>field(k,s[i+1]||'回到开头的回答，概括主要理由。')).join('')+details('检查提纲','只读第一句和最后一句，态度有变化吗？\n'+drills[id][8])}
function respond(){let a=drills[id];return '<p>阅读对方的理由，挑出直接回应它的思路。</p><blockquote class=english>'+q[8]+'</blockquote>'+test('rebut','哪个回应更有针对性？',[q[9],a[4]],'另一个回应的问题是：'+a[5])+field('让步','哪些情况下，对方的理由成立？')+field('反驳','尝试用自己的话回应对方，中文或英文均可。')}
function revise(){
 let a=drills[id]
 return '<p>先判断逻辑漏洞，再试着把缺失的环节写出来。</p><blockquote>'+q[10]+'</blockquote>'+test('detect','这段推理最需要怎样改？',[q[11],a[6],a[7]],a[8])+field('修改后的论证','保留有道理的部分，补上缺失的推理。')
}
function readTask(){
 let parts=q[3].split('/'),missing=parts.filter((v,i)=>i%2&&!d.marks.includes(i)),extra=parts.filter((v,i)=>!(i%2)&&d.marks.includes(i))
 return '<p>点击题目中的关键片段，标出讨论对象、范围和限定词。</p><div class="english marking">'+parts.map((s,i)=>btn(s.trim(),'mark('+i+')','tag '+(d.marks.includes(i)?'selected':''))).join(' ')+'</div><h3>哪句话最准确地概括了写作任务？</h3>'+quiz()+(d.check?'<div class=note>'+(missing.length?'再看看　'+missing.join(' / ')+'\n':'')+(extra.length?'可以少标　'+extra.join(' / ')+'\n':'')+tasks[id]+'</div>':'')
}
function lesson(){
 let a=drills[id]
 switch(m){
 case 0:return readTask()
 case 1:return guideIdea()
 case 2:return position()
 case 3:return chainLab()
 case 4:return respond()
 case 5:return revise()
 case 6:return '<p>哪个表达能保留原题的意思？</p><blockquote class=english>'+q[12]+'</blockquote>'+quiz()+field('造句练习','用准确的替换短语写一个完整句子。')
 case 7:return '<p>先找出不能改变的意思，再选择一种改写方式。</p><div class="line wrap">'+['换词','调语序','两者结合'].map((v,i)=>btn(v,'flip(\'method\','+i+')','soft '+(d.method===i?'selected':''))).join('')+'</div>'+(d.method===undefined?'':'<div class=note>'+['保留句子骨架，先处理 “'+q[12]+'”。','试着改变主语，或把原因、条件等信息提前。','先重组主语和谓语，再检查近义词是否符合语境。'][d.method]+'</div>')+field('英文改写','用自己的话重述题干陈述部分',4)+field('开头回应',stems[id][1])+details('对照参考表达',q[15]+'\n\n核对限定信息：'+q[3].split('/').filter((_,i)=>i%2).join(' · '))
 case 8:return work()
 }}
function levelPass(){
 if(!d.level)return d.sorted&&d.seq.every((x,i)=>x===i)
 if(d.level===1)return d.example===0
 return true
}
function proceed(){
 if(m===3&&d.level!==2){
 if(!levelPass())return toast(d.level?'请再比较两个例子':'请完成排序并核对')
 flip('level',(d.level||0)+1);scrollTo(0,0);return}
 if(m===3&&(d.example>0||d.sortError))return toast('请先回看答错的排序或例证')
 if(m===4&&d.rebut!==0||m===5&&d.detect!==0)return toast('请先选出更准确的回应')
 if(m===5)d.answer5=q[11]
 finish()
}
function pin(){d.saved??={};d.saved[m]=!d.saved[m];saveAndDraw()}
function review(){
 let pinned=[],done=0
 for(let [i,x] of Object.entries(state.logs)){
 done+=count(i)
 for(let [j,a] of Object.entries(x.saved||{}))if(a)pinned.push(btn(bank[i][0]+' · '+unitName(i,j)+' ↗','start('+i+','+j+')'))
 }
 return '<div class=panel><div class=row><h3>我的收藏 · '+pinned.length+'</h3><small>累计完成 '+done+' 项</small></div><div class="line wrap">'+(pinned.join('')||'遇到需要再想一想的题，点「☆ 收藏」放到这里。')+'</div></div>'
}
function nextTopic(){
 const next=following(),step=d.level||0
 if(next===id)return toast("当前筛选仅一题，可返回题库调整");if(m===3&&next<baseSize&&id<baseSize){state.logs[next]??={done:{},wrong:{},marks:[]};state.logs[next].level=step}
 start(next,m)
}
function snapshot(){
 if(!chain.every(k=>d[k]?.trim()))return toast('请先写完五步，再对照修改')
 d.draft=chain.map(k=>d[k]);saveAndDraw()
}
function reflect(){
 if(!d.draft)return '<div class=actions>'+btn('保留初稿，开始修改','snapshot()')+'</div>'
 return '<div class=note><b>初稿已保留</b>　直接修改上方内容，再展开对照。</div>'+details('初稿与当前稿',chain.map((k,i)=>k+'　'+(d[k]===d.draft[i]?'未修改':'已修改')+'\n初稿　'+esc(d.draft[i])+'\n当前　<span data-now="'+k+'">'+esc(d[k])+'</span>').join('\n\n'))
}
function updateDraft(k){
 const el=document.querySelector('[data-now="'+k+'"]')
 if(el){el.textContent=d[k];el.parentNode.querySelectorAll('[data-now]').forEach((node,i)=>{let before=node.previousSibling;if(before?.nodeType===3)before.textContent=(i?'\n\n':'')+chain[i]+'　'+(d[chain[i]]===d.draft[i]?'未修改':'已修改')+'\n初稿　'+d.draft[i]+'\n当前　'})}
}
