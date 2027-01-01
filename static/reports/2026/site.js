"use strict";
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const files={
 heart:['M3 3h5v2h4V3h5v2h2v8h-2v2h-2v2h-2v2H7v-2H5v-2H3v-2H1V5h2z','rM3 5h5v2h4V5h5v7h-2v2h-2v2h-2v1H9v-1H7v-2H5v-2H3z','wM4 6h3v2H6v2H4z'],
 star:['M8 0h4v3h2v3h6v5h-2v2h-2v6h-5v-2H9v2H4v-6H2v-2H0V6h6V3h2z','oM9 2h2v3h2v3h5v2h-2v2h-2v5h-2v-2H8v2H6v-5H4v-2H2V8h5V5h2z','yM9 3h2v3h2v2h4v1h-2v2h-2v3H7v-3H5V9H3V8h4V6h2z','wM8 8h3v2H8z'],
 flag:['M2 0h10v2h7v11h-8v-2H5v7h2v2H0v-2h2z','rM5 2h6v2h6v7h-5V9H5z','yM5 2h2v7H5z','wM8 3h3v2H8z'],
 bag:['M7 0h6v2h3v2h2v6h2v8h-2v2H2v-2H0v-8h2V4h2V2h3z','oM4 5h2V4h8v1h2v13H4z','yM4 5h2V4h8v1h2v4H4z','kM5 11h10v6H5z','yM6 12h8v4H6z','kM9 12h2v2H9z','rM1 11h2v6H1zm16 0h2v6h-2z','wM6 5h5v1H6z'],
 play:['M4 2h3v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H4z'],
 pen:['M12 0h4v2h2v2h2v4h-2v2h-2v2h-2v2h-2v2h-2v2H8v2H0v-8h2v-2h2V8h2V6h2V4h2V2h2z','rM13 2h2v2h2v3h-2V5h-2V4h-2V3h2z','yM9 6h2v2h2v2h-2v2H9v2H7v-2H5v-2h2V8h2z','wM3 13h2v2h2v2H3z'],
 code:['M0 2h20v16H0z','bM1 3h18v3H1z','wM2 4h2v1H2zm3 0h2v1H5z','mM6 8h2v2H6v3h2v2H6v-2H4v-3h2zm6 0h2v2h2v3h-2v2h-2v-2h2v-3h-2z','yM10 8h1v4h-1v3H9v-4h1z'],
 book:['M3 1h14v2h2v16H3v-1H1V3h2z','bM3 3h13v10H3z','cM4 3h2v10H4z','wM4 15h13v2H4z','yM8 5h6v2H8z','wM8 8h4v1H8z','rM12 15h3v5h-3z'],
 search:['M4 0h8v2h2v2h2v8h-1v1h2v2h2v2h1v3h-4v-2h-2v-2h-2v-1H4v-1H2v-2H0V4h2V2h2z','cM5 2h6v2h2v7h-2v2H5v-2H3V4h2z','wM5 4h5v2H7v3H5z','oM14 13h1v2h2v2h-2v-2h-1z'],
 clock:['M5 0h10v2h2v2h2v2h1v8h-2v2h-1v2h-2v2H5v-2H3v-2H1v-2H0V6h1V4h2V2h2z','oM6 2h8v2h2v2h2v8h-2v2h-2v2H6v-2H4v-2H2V6h2V4h2z','wM6 4h8v2h2v8h-2v2H6v-2H4V6h2z','kM9 5h2v5h3v2H9z'],
 bot:['M8 0h4v3h-1v2h5v2h2v2h2v6h-2v2h-2v2H4v-2H2v-2H0V9h2V7h2V5h5V3H8z','cM9 1h2v1H9z','wM4 7h12v9H4z','bM4 15h12v2H4z','kM5 9h10v5H5z','mM7 10h2v3H7zm4 0h2v3h-2z'],
 bubble:['M0 2h20v13h-9v2H9v2H4v-4H0z','cM2 4h16v9h-8v2H8v1H6v-3H2z','kM5 8h2v2H5zm4 0h2v2H9zm4 0h2v2h-2z'],
 copy:['M2 1h12v3H4v10H2zm4 5h12v13H6z','wM8 8h8v9H8z'],
 home:['M9 1h2v2h3v2h2v2h2v2h2v3h-3v7H3v-7H0V9h2V7h2V5h2V3h3z','yM5 10h10v7h-4v-5H9v5H5z','rM7 7h2V5h2v2h2v2H7z']
};
const colors={k:'#111b41',w:'#fffefa',y:'#ffdf49',o:'#ff953e',r:'#ff595e',b:'#4e83ff',c:'#a7e6ff',m:'#78f2c8'};
function pixel(name){return '<svg class="pixel" viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true">'+files[name].map(part=>'<path fill="'+(colors[part[0]]||colors.k)+'" d="'+(part.startsWith('M')?part:part.slice(1))+'"/>').join('')+'</svg>'}
function logo(){
 const ABC={R:'11110100011000111110101001001010001',E:'11111100001000011110100001000011111',X:'10001100010101000100010101000110001',P:'11110100011000111110100001000010000',L:'10000100001000010000100001000011111',A:'01110100011000111111100011000110001',Y:'10001100010101000100001000010000100'};
 let s='<svg viewBox="0 0 55 8" aria-hidden="true" shape-rendering="crispEdges">';
 [...'REXREPLAY'].forEach((c,j)=>{s+='<path fill="'+(j<3?'#ffdf49':'white')+'" d="';[...ABC[c]].forEach((p,i)=>{if(p==='1')s+='M'+(j*6+(j>=3?2:0)+i%5)+' '+(i/5|0)+'h1v1h-1z'});s+='"/>'});
 $('#brandmark').innerHTML=s+'</svg>';
}
logo();
all('[data-icon]').forEach(el=>el.innerHTML=pixel(el.dataset.icon));
$('#hearts').innerHTML=pixel('heart').repeat(3);
let index=0, selection=0;
let seen=new Set();
let drafts=stories.map(s=>s.prompt);
const map=$('#map'),stops=$('#stops'), stage=$('#stage'), inventory=$('#inventory'), header=$('#header');
function markGroup(parent,i){
 Array.from(parent.children).forEach((el,j)=>{el.setAttribute('aria-selected',String(i===j));el.tabIndex=i===j?0:-1});
}
function selectStory(i){
 index=i;seen.add(i);
 const e=stories[i];
 markGroup(stops,i);
 $('#progressCount').textContent='已回看 '+seen.size+' / 6';
 $('#ticks').innerHTML=stories.map((_,j)=>'<i class="'+(seen.has(j)?'on':'')+'"></i>').join('');
 stage.setAttribute('aria-labelledby','stop'+i);
 $('#where').innerHTML='<time>'+e.span+'</time><span>'+e.tool+'</span>';
 $('#storyTitle').textContent=e.title;
 $('#storyText').textContent=e.text;
 $('#discovery').textContent=e.key;
 $('#logTitle').textContent=e.weekHighlights?'周报摘要':'对话摘录';
 const entries=e.weekHighlights?e.weekHighlights.map(id=>[...weeks[id],'周报']):e.quotes;
 $('#exchange').replaceChildren(...entries.map(([date,words,speaker='Rex'])=>{
   const item=document.createElement('div');
   const who=document.createElement('div');
   who.className='who';
   const time=document.createElement('span'),author=document.createElement('b');
   time.textContent=date;author.textContent=speaker;who.append(time,author);
   const content=document.createElement(e.weekHighlights?'p':'blockquote');
   content.textContent=words;item.append(who,content);
   return item;
 }));
 $('#nextStory').textContent=i===5?'查看数据':'下一段回放';
 if(stage.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)stage.animate([{opacity:.58,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:280});
}
function selectPrompt(i){
 selection=i;
 markGroup(inventory,i);
 $('#editor').setAttribute('aria-labelledby','slot'+i);
 $('#promptName').textContent=stories[i].promptName;
 $('#prompt').value=drafts[i];$('#prompt').scrollTop=0;
 updateCopy();
}
function tabs(el,fn){
 el.addEventListener('keydown',ev=>{
   let idx=Number(document.activeElement.dataset.i);
   if(!Number.isInteger(idx))return;
   const key=ev.key;
   if(key==='ArrowLeft'||key==='ArrowUp')idx=(idx+5)%6;
   else if(key==='ArrowRight'||key==='ArrowDown')idx=(idx+1)%6;
   else if(key==='Home')idx=0;
   else if(key==='End')idx=5;
   else return;
   ev.preventDefault();fn(idx);el.children[idx].focus();
 });
}
stories.forEach((s,i)=>{
 let a=document.createElement('button');
 a.id='stop'+i;a.dataset.i=i;a.setAttribute('aria-controls','stage');a.setAttribute('role','tab');
 a.innerHTML='<span class="tile">'+pixel(s.icon)+'</span><b>'+s.name+'</b><small>'+s.month+' 月</small>';
 a.onclick=()=>{selectStory(i);if(matchMedia('(max-width:680px)').matches)stage.scrollIntoView({block:'start'})};stops.appendChild(a);
 let b=document.createElement('button');
 b.id='slot'+i;b.dataset.i=i;b.setAttribute('aria-controls','editor');b.setAttribute('role','tab');
 b.innerHTML=pixel(s.icon)+'<span><b>'+s.name+'</b><span>'+s.short+'</span></span>';
 b.onclick=()=>selectPrompt(i);inventory.appendChild(b);
});
tabs(stops,selectStory);tabs(inventory,selectPrompt);
$('#nextStory').onclick=()=>{
 if(index===5){location.hash='stats';return}
 selectStory(index+1);
 const dest=matchMedia('(max-width:860px)').matches?stage:stops;
 dest.scrollIntoView({block:'start'});stage.focus({preventScroll:true});
};
$('#jumpPrompt').onclick=()=>selectPrompt(index);
$('.bars').innerHTML=[2,1,22,3,1].map((v,i)=>'<div><div style="--n:'+v+'"><b>'+v+'</b></div><small>'+(5+i)+' 月</small></div>').join('');
function selectWeek(i){
 Array.from($('#dates').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#week').innerHTML='<b>'+weeks[i][0]+'</b><span>'+weeks[i][1]+'</span>';
}
weeks.forEach(([d,t],i)=>{const btn=document.createElement('button');btn.innerText=d;btn.setAttribute('aria-label',d.replace('.','月')+'日周报');btn.onclick=()=>selectWeek(i);$('#dates').appendChild(btn)});
function updateCopy(){
 $('#reset').disabled=drafts[selection]===stories[selection].prompt;
 $('#copyState').textContent='修改只在本页保留';
 $('#copy').disabled=!$('#prompt').value.trim();
}
$('#prompt').oninput=e=>{drafts[selection]=e.target.value;updateCopy()};
$('#reset').onclick=()=>{drafts[selection]=stories[selection].prompt;selectPrompt(selection);$('#copyState').textContent='已恢复模板'};
$('#copy').onclick=async()=>{
 const el=$('#prompt');let ok=false;
 try{await navigator.clipboard.writeText(el.value);ok=true}catch(e){
   el.focus();el.select();
   try{ok=document.execCommand('copy')}catch{}
 }
 $('#copyState').textContent=ok?'已复制到剪贴板':'已选中文本，请手动复制';
};
const menu=$('#hamburger'),drawer=$('#drawer');
function showMenu(open){
 drawer.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航':'打开导航');header.classList.toggle('open',open);
}
menu.onclick=()=>showMenu(drawer.hidden);
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden){showMenu(false);menu.focus()}});
const notes=$('#notes');
all('.source').forEach(b=>b.onclick=()=>{notes.showModal();notes.scrollTop=0});
$('#close').onclick=()=>notes.close();
notes.onclick=e=>{if(e.target===notes&&e.target.getBoundingClientRect){const r=notes.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)notes.close()}};
function scrollHeader(){header.classList.toggle('fixed',scrollY>32)}
document.addEventListener('scroll',scrollHeader,{passive:true});
selectStory(0);selectPrompt(0);selectWeek(1);scrollHeader();
