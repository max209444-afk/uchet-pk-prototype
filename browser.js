let s=loadRegistry(),timer,stage=document.getElementById('stage');
function el(tag,par,sty){let o=document.createElement(tag);par.appendChild(o);Object.assign(o.style,sty);return o}
function draw(n,par){
 let e=el('div',par,{left:n.x+'px',top:n.y+'px',width:n.w+'px',height:n.h+'px',background:n.bg,borderRadius:n.rad+'px',opacity:n.opacity||1,boxShadow:(n.border?'inset 0 0 0 1px '+n.border:'')+(n.shadow?(n.border?',':'')+'0 10px 32px #16233429':'')});
 if(n.t!==undefined){Object.assign(e.style,{fontSize:n.size+'px',lineHeight:n.h+'px',fontWeight:n.bold?700:400,color:n.color,textAlign:n.align,whiteSpace:'nowrap',textOverflow:'ellipsis',overflow:'hidden'});e.innerText=n.t;e.className='text'}
 if(n.svg)e.innerHTML=n.svg;
 if(n.act){e.dataset.a=n.act;e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',n.name);e.onclick=ev=>{ev.stopPropagation();run(n.act)}}
 if(n.search||n.input){
 let {value,options,ht,key,ph}=n.input||{key:'q',value:s.q,ph:'Поиск по названию или инв. номеру',ht:42};
 let input=el(options?'select':ht>42?'textarea':'input',e,{left:n.search?'39px':'12px',top:ht>42?'11px':0,width:(n.w-(n.search?80:options||key==='date'?45:24))+'px',height:(ht>42?ht-15:ht)+'px',color:value?ink:mut});
 input.name=key;input.setAttribute('aria-label',key);input.placeholder=ph;
 if(options){for(let v of (key==='room'?['',...options]:options))input.add(new Option(v||ph,v))}
 input.value=value;input.maxLength=key==='desc'?135:key==='issue'?80:key==='inv'?14:key==='model'?30:key==='date'?10:45;
 input.onclick=ev=>ev.stopPropagation();
 if(n.search)input.oninput=()=>{s.q=input.value;s.page=0;s.id=null;s.msg='';paint(true)};
 else input.oninput=()=>{input.style.color=ink;if(key.startsWith('hw'))s.draft.hw[+key[2]]=input.value;else s.draft[key]=input.value;delete s.errors[key];if(options)paint()};
 if(options)icDom(e,'down',n.w);else if(key==='date')icDom(e,'date',n.w);
 if(n.search){icDom(e,'search',0);if(s.q)draw(n.children[n.children.length-1],e)}
 e.onclick=ev=>{ev.stopPropagation();input.focus();if(options&&input.showPicker)input.showPicker()};
 }else n.children.forEach(c=>draw(c,e))
}
function icDom(e,k,w){el('span',e,{position:'absolute',top:'12px',left:(w?w-30:13)+'px',pointerEvents:'none'}).innerHTML=svg(k,18,sub)}
function paint(focus){stage.innerHTML='';draw(render(s),stage);if(focus){let a=document.querySelector('[name=q]');a.focus();a.setSelectionRange(a.value.length,a.value.length)}}
function scale(){stage.style.transform='scale('+Math.min(innerWidth/1440,innerHeight/900)+')'}
onresize=scale;scale();paint()
