const ink='#1C2431',sub='#596578',mut='#6D7789',line='#E2E6EB',edge='#D6DBE2',brand='#D74720',accent='#E95027',pale='#FFF0E9',white='#FFFFFF',paper='#F6F7F9';
// Technician profile name: single source of truth (sidebar profile + maintenance form prefill)
const TECH_NAME='А. Кузнецов';
const icons={
pc:'M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M12 18v3m-4 0h8',
logo:'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M12 17v4m-5 0h10M8 10l3 3 5-6',
wrench:'M21 6.1a6 6 0 0 1-7.5 7.6l-7.3 7.2a2.3 2.3 0 0 1-3.2-3.2l7.2-7.3A6 6 0 0 1 17.9 3l-4.1 4.1 3.1 3.1Z',
alert:'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v4m0 3.5v.1',
chart:'M3 3v16a2 2 0 0 0 2 2h16M8 16v-6m5 6V4m5 12V8',
plus:'M12 5v14M5 12h14',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',
export:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
edit:'M15 5l4 4M4 16 17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1Z',
trash:'M3 6h18M9 6V3h6v3m-10 0 1 13q0 2 2 2h8q2 0 2-2l1-13M10 10v7m4-7v7',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
room:'M3 21h18M5 21V5q0-2 2-2h10q2 0 2 2v16m-9 0v-4h4v4M9 8h1m4 0h1m-6 4h1m4 0h1',
date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
reset:'M3 4v6h6M3.3 10a9 9 0 1 1 1 7',
filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
check:'M5 12l5 5L20 6',close:'M6 6l12 12M6 18 18 6',sort:'M12 20V4m-6 6 6-6 6 6',
cpu:'M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM9 9h6v6H9ZM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
};
function campus(){
 let paths='<circle cx="146" cy="63" r="44" fill="#FFE5D6"/><path d="M0 94h218M17 52h53m-21-5h32m96 40h41" stroke="#E3E4E7"/>';
 let b='M0 158H217M0 164h192M0 172h76M0 106H217V158H0ZM0 110H217M0 149H217';
 for(let i=0;i<18;i++)for(let y of [116,132])b+='M'+(1+12*i)+' '+y+'h5v10h-5Z';
 paths+='<path d="'+b+'" stroke="#C9CFD8" fill="#FAFBFC"/>';
 b='M48 157V90H167V157ZM43 90L107 57L172 90ZM43 90H172v5H43ZM56 86L107 61L159 86ZM107 57V31M107 32l19 3v10l-19-3ZM48 101H167M43 157H172V161H43ZM39 161H176V165H39ZM35 165H180V169H35Z';
 for(let i=0;i<6;i++)b+='M'+(54+i*20)+' 103h7v49h-7ZM'+(52+i*20)+' 101h11v4h-11ZM'+(52+i*20)+' 151h11v5h-11Z';
 b+='M87 156V134H107V156M117 156V134H127V156';
 paths+='<path fill="white" stroke="#B8C0CC" d="'+b+'"/><circle fill="#FFF5ED" stroke="#C8B3AA" cx="107" cy="76" r="6"/><path stroke="#BC856E" d="M107 72v4l3 1"/>';
 for(let x of [19,193,204])paths+='<path fill="#F2F4F7" stroke="#C8CFD7" d="M'+x+' 149c-20 1-7-50 0-50s20 51 0 50Z"/><path stroke="#C2C8D1" d="M'+x+' 161v-44m0 21-5-7m5-3 4-5"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="218" height="184" viewBox="0 0 218 184">'+paths+'</svg>';
}
function svg(key,size,c){return key==='campus'?campus():'<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24"><path d="'+icons[key]+'" stroke="'+c+'" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'}
const statuses=['Исправен','Требует обслуживания','В ремонте'],rooms=['304','207','412','105','308','401'],dates=['За декабрь 2026','За ноябрь 2026','До 01.11.2026','Без обслуживания'],today=new Date().toLocaleDateString('ru-RU',{year:'numeric',month:'2-digit',day:'2-digit'});
const models=['Dell OptiPlex 7010','Lenovo ThinkCentre M70s','HP ProDesk 400 G7','Dell OptiPlex 5090','ASUS ExpertCenter D5','HP EliteDesk 800 G6','Lenovo ThinkCentre M80s','Dell Vostro 3910','HP ProDesk 600 G6','Acer Veriton X','Dell OptiPlex 7090','ASUS ExpertCenter D7'];
const hw=['Intel Core i5-12500','16 ГБ DDR4','SSD 512 ГБ','Intel UHD Graphics 770','Windows 11 Pro'];
function base(){
 let db=[];for(let i=0;i<36;i++){
 let n=i%12, issue=['','Шум вентилятора','','','Не включается','','','Нет сети','','','Перегрев',''][n],id=i+1;
 let date=['15.12','02.10','10.12','28.11','06.11','08.12','19.12','14.10','17.12','05.12','21.09','12.12'][n]+'.2026';
 db.push({id,inv:'ИНВ-'+(24000+id),model:models[n],room:rooms[([1,0,2,0,3,4,2,1,5,0,4,5][n]+Math.floor(i/12)*2)%6],status:issue?(n===4?2:1):0,issue,date,hw:hw.slice(),history:[[date,'Профилактика','Очистка корпуса и проверка температуры.'],['18.05.2026','Обновление ПО','Установлены обновления ОС и драйверы.'],['12.02.2026','Диагностика','Проверены память и накопитель.']]})
 }return db
}
function init(){return {db:base(),id:2,q:'',room:'',status:'',date:'',page:0,tab:'',form:'',menu:'',msg:'',errors:{},draft:{}}}
function get(s){return s.db.find(r=>r.id===s.id)}
function filtered(s){return s.db.filter(r=>(!s.onlyIssues||!!r.issue)&&(r.model+' '+r.inv).toLowerCase().includes(s.q.toLowerCase().trim())&&(!s.room||s.room===r.room)&&(!s.status||statuses[r.status]===s.status)&&(!s.date||[r.date.slice(3)==='12.2026',r.date.slice(3)==='11.2026',r.date&&r.date.split('.').reverse().join('')<'20261101',!r.date][dates.indexOf(s.date)]))}
function group(p,name,x,y,w,h,bg='',rad=0,border='',act=''){
 let o={name,x,y,w,h,bg,rad,border,act,children:[]};if(p)p.children.push(o);return o
}
function txt(p,name,t,x,cy,w,size=14,color=ink,bold=false,align='left'){
 let h=Math.ceil(size*1.45/2)*2;let o=group(p,name,x,cy-h/2,w,h);Object.assign(o,{t:String(t),size,color,bold,align});return o
}
function ic(p,key,x,cy,size=18,color=sub){
 let o=group(p,'Icon / '+key,x,cy-size/2,size,size);o.svg=svg(key,size,color);return o
}
function rule(p,x,y,w){group(p,'Divider',x,y,w,1,line)}
function control(p,act,label,x,y,w,icon='',kind='',h=38){
 let hot=kind==='primary',c=hot?white:kind==='danger'?'#BF3C3A':kind==='off'?'#9099A7':ink;
 let o=group(p,'Button / '+label,x,y,w,h,hot?brand:white,8,hot?'':edge,act);
 if(icon)ic(o,icon,14,h/2,17,c);
 txt(o,'Label',label,icon?36:4,h/2,icon?w-44:w-8,14,c,true,icon?'left':'center');
 o.component='Button / '+label+(kind==='off'?' / Disabled':'');return o
}
function chip(p,r,x,y){
 let k=r.status,c=['#147451','#925303','#B33340'][k],bg=['#E3F6EF','#FFF1D6','#FDE7EB'][k],w=[100,194,108][k];
 let o=group(p,'Status / '+statuses[k],x,y-13,w,26,bg,13);
 group(o,'Indicator',10,10,6,6,['#1A996D','#E59312','#DD4855'][k],3);
 txt(o,'Label',statuses[k],22,13,w-26,13,c,true);o.component=o.name
}
function nav(root){
 let p=group(root,'Navigation / Sidebar',0,0,218,900,white);p.clip=true;
 group(p,'Right border',217,0,1,900,line);
 let l=group(p,'Brand',22,28,37,37,accent,10);ic(l,'logo',6.5,18.5,24,white);
 txt(p,'Product','УчетПК',70,46,135,23,ink,true);
 ['Компьютеры','Обслуживание','Проблемы','Отчеты'].forEach((v,i)=>{
 let o=group(p,'NavItem / '+v,14,100+i*48,190,42,i?'':pale,8,'',['home','maintenance','issues','export'][i]);
 ic(o,['pc','wrench','alert','chart'][i],14,21,20,i?sub:brand);txt(o,'Label',v,46,21,142,15,i?sub:brand,!i);o.component=o.name
 });
 let art=group(p,'Illustration / Университет',0,618,218,184);art.svg=campus();art.component='Brand / Campus';
 rule(p,18,815,182);let av=group(p,'Avatar',20,837,38,38,'#EDEFF3',19);
 txt(av,'Initials','АК',0,19,38,14,sub,true,'center');txt(p,'Full name',TECH_NAME,69,847,143,14,ink,true);txt(p,'Role','Администратор',69,867,143,13,sub);
}
function filterbar(root,s){
 let p=group(root,'Filters',248,101,1162,42);
 let entries=[['q',0,364,'search','Поиск по названию или инв. номеру'],['room',376,196,'room','Все классы'],['status',584,254,'filter','Все состояния'],['date',850,258,'date','Дата обслуживания']];
 entries.forEach(([key,x,w,k,ph])=>{
 let active=(key==='status'&&s.onlyIssues)||s.menu===key||!!s[key],o=group(p,'Filter / '+key,x,0,w,42,white,8,active?accent:edge,'filter:'+key);
 ic(o,k,13,21,18,active?brand:sub);
 txt(o,'Value',key==='status'&&s.onlyIssues?'С проблемами':s[key]?(key==='room'?'Класс ':'')+s[key]:ph,40,21,w-65,14,key==='q'&&!s.q?mut:ink);
 if(key!=='q')ic(o,'down',w-29,21,16);
 else {o.search=true;if(s.q){let clear=group(o,'Clear',w-35,3,34,36,'',0,'','clear');ic(clear,'close',8,18,18)}}
 });
 let reset=group(p,'Reset',1120,0,42,42,white,8,edge,'reset');ic(reset,'reset',12,21,18);
}
function table(root,s){
 const rows=filtered(s),start=s.page*12,part=rows.slice(start,start+12),r=part.find(x=>x.id===s.id);
 let head=group(root,'PageHeader',248,24,1162,46);
 txt(head,'Title','Компьютеры',0,22,217,30,ink,true);
 let count=group(head,'Count',219,8,46,28,'#E7EBF0',14);
 txt(count,'Number',rows.length,0,14,46,15,sub,true,'center');
 control(head,'export','Экспорт',891,2,125,'export','',42);control(head,'new','Добавить',1028,2,134,'plus','primary',42);
 filterbar(root,s);
 let card=group(root,'Registry',248,163,1162,709,white,12,edge);
 let bar=group(card,'Toolbar',1,1,1160,61);
 txt(bar,'Selection',r?'Выбран ПК':'Компьютер не выбран',19,30,r?90:250,14,sub);
 if(r)txt(bar,'Inventory',r.inv,109,30,160,14,ink,true);
 control(bar,r?'edit':'','Редактировать',543,12,166,'edit',r?'':'off',36);
 control(bar,r?'service':'','Добавить обслуживание',719,12,245,'wrench',r?'':'off',36);
 control(bar,r?'delete':'','Удалить',974,12,116,'trash',r?'danger':'off',36);
 let close=group(bar,'Clear selection',1105,12,36,36,'',7,'',r?'deselect':'');ic(close,'close',8,18,20,mut);
 rule(card,1,61,1160);
 let th=group(card,'Table / Header',1,62,1160,48,'#F7F8FA');
 const xs=[53,110,244,492,621,830,982];
 ['ID','Инв. номер','Название / модель','Компьютерный','Состояние','Последнее','Проблемы'].forEach((v,i)=>txt(th,'Column / '+v,v,xs[i],i===3||i===5?16:24,[24,128,222,127,202,142,155][i],13,sub,true));
 ic(th,'sort',75,24,14);txt(th,'Class','класс',492,32,115,13,sub,true);txt(th,'Service','обслуживание',830,32,140,13,sub,true);
 rule(card,1,110,1160);
 part.forEach((v,i)=>{
 let sel=v.id===s.id, row=group(card,'Row / '+v.inv,1,111+45*i,1160,45,sel?'#FFF5EF':white,0,'','row:'+v.id);
 if(sel)group(row,'Selection',0,0,3,44,accent);
 let cb=group(row,'Select',4,1,42,42,'',0,'','select:'+v.id);
 let b=group(cb,'Box',13,13,16,16,sel?accent:white,4,sel?'':'#BFC7D2');if(sel)ic(b,'check',1,8,14,white);
 txt(row,'ID',('00'+v.id).slice(-3),53,22,52,14,sub);
 txt(row,'Inventory',v.inv,110,22,126,14,ink,true);
 ic(row,'pc',244,22,17,mut);txt(row,'Model',v.model,270,22,216,14);
 txt(row,'Class',v.room,492,22,114,14);
 chip(row,v,621,22);txt(row,'Last service',v.date||'—',830,22,141,14,v.date?ink:mut);
 txt(row,'Issue',v.issue||'—',982,22,143,13,v.issue?ink:'#8893A2');
 ic(row,'right',1129,22,16,'#8993A2');rule(row,0,44,1160);
 });
 if(!part.length){ic(card,'search',561,290,38,mut);txt(card,'Empty','Компьютеры не найдены',0,341,1162,19,ink,true,'center');control(card,'reset','Сбросить фильтры',481,374,200)}
 let ft=group(card,'Pagination',1,651,1160,57);rule(ft,0,0,1160);
 txt(ft,'Range',part.length?'Показано '+(start+1)+'–'+(start+part.length)+' из '+rows.length:'Нет записей',19,28,280,14,sub);
 let pages=Math.ceil(rows.length/12);
 if(pages>1){
 let offset=Math.min(Math.max(0,s.page-3),Math.max(0,pages-7));
 let countPages=pages;
 pages=Math.min(7,pages);
 let from=1149-(pages+2)*38;
 for(let j=0;j<pages+2;j++){
 let cur=j+offset===s.page+1,prev=j===0,next=j===pages+1,to=prev?s.page-1:next?s.page+1:j+offset-1;
 let o=group(ft,'Page / '+j,from+j*38,12,32,32,cur?pale:'',6,'',to<0||to>=countPages||cur?'':'page:'+to);
 if(prev||next)ic(o,prev?'left':'right',7,16,18,o.act?ink:'#AEB6C3');else txt(o,'Number',j+offset,0,16,32,14,cur?brand:sub,cur,'center')
 }}
}
function dim(root,act){let o=group(root,'Scrim',0,0,1440,900,'#172337',0,'',act);o.opacity=0.28}
function exitBtn(p,w,y,act){let b=group(p,'Close',w-62,y-18,36,36,'',7,'',act);ic(b,'close',7,18,22)}
const tabs=['Общее','Оборудование','История обслуживания','Проблемы'];
function panel(root,s){
 let r=get(s);dim(root,'back');
 let p=group(root,'Drawer / Computer',786,0,654,900,white);p.shadow=true;
 let tile=group(p,'Device',30,32,56,56,pale,14);ic(tile,'pc',13,28,30,brand);
 txt(p,'Title',r.model,102,45,474,23,ink,true);txt(p,'Subtitle',r.inv+'   ·   Класс '+r.room,103,75,425,15,sub);
 exitBtn(p,654,50,'back');
 let t=group(p,'Tabs',0,109,654,48);rule(t,0,47,654);
 tabs.forEach((v,i)=>{
 let sel=v===s.tab,w=[55,119,190,88][i],o=group(t,'Tab / '+v,[30,117,270,494][i],0,w,48,'',0,'','tab:'+i);
 txt(o,'Label',v,0,22,w,14,sel?brand:sub,true);
 if(sel)group(o,'Underline',0,45,w-3,3,accent,2)
 });
 let body=group(p,'Content / '+s.tab,30,190,594,604);
 function kv(p,y,name,v){txt(p,'Label / '+name,name,0,y,235,15,sub);txt(p,'Value / '+name,v,242,y,350,15,ink,true);rule(p,0,y+25,594)}
 let tab=tabs.indexOf(s.tab);
 if(tab===0){
 txt(body,'Section','Основные сведения',0,14,420,19,ink,true);
 kv(body,70,'ID',('00'+r.id).slice(-3));kv(body,122,'Инвентарный номер',r.inv);kv(body,174,'Название / модель',r.model);
 kv(body,226,'Компьютерный класс',r.room);kv(body,278,'Состояние','');chip(body,r,242,278);
 kv(body,330,'Последнее обслуживание',r.date||'Нет записей');
 let bl=group(body,'Issue summary',0,389,594,94,r.issue?'#FFF7E9':paper,10,'','tab:3');
 ic(bl,r.issue?'alert':'check',18,29,20,r.issue?'#A9610A':'#147451');
 txt(bl,'Title',r.issue?'Открытая проблема':'Нет открытых проблем',50,29,450,15,ink,true);
 txt(bl,'Description',r.issue||'Замечаний по работе компьютера нет.',50,60,494,15,sub);ic(bl,'right',554,47,18)
 }else if(tab===1){
 txt(body,'Section','Конфигурация',0,14,450,19,ink,true);
 hardwareNames.forEach((name,i)=>kv(body,70+i*52,name,r.hw[i]||'—'));
 }else if(tab===2){
 txt(body,'Section','История обслуживания',0,14,400,19,ink,true);
 txt(body,'Count','Всего записей — '+r.history.length,400,14,194,14,sub,false,'right');
 if(!r.history.length)txt(body,'Empty','Записей пока нет.',0,68,580,15,sub);
 let hstart=(s.histPage||0)*4;
 if(r.history.length>4){control(body,'histPrev','Назад',370,582,95,'','',32);control(body,'histNext','Далее',473,582,105,'','',32)}
 r.history.slice(hstart,hstart+4).forEach(([d,kind,desc,author=TECH_NAME],i)=>{
 let o=group(body,'Entry / '+d,0,55+i*132,594,132);
 if(i+1<Math.min(4,r.history.length-hstart))group(o,'Line',18,36,1,98,line);
 let a=group(o,'Type',0,0,36,36,i?paper:pale,18);ic(a,'wrench',9,18,18,i?sub:brand);
 txt(o,'Type',kind,52,17,375,16,ink,true);txt(o,'Date',d,430,17,163,14,sub,false,'right');
 wrap(o,'Description',desc,52,50,536,15,sub,2);
 txt(o,'Author',author,52,101,520,13,mut)
 });
 }else{
 txt(body,'Section',r.issue?'Открытые проблемы':'Нет открытых проблем',0,14,540,19,ink,true);
 if(r.issue){let card=group(body,'Issue',0,54,594,142,'#FFF8EC',12,'#F1DEB4');ic(card,'alert',20,32,20,'#A9610A');wrap(card,'Description',r.issue,54,32,510,16,ink,3);chip(card,r,54,107)}
 }
 let f=group(p,'Actions',0,814,654,86);rule(f,0,0,654);
 control(f,'edit','Редактировать',198,22,166,'edit','',42);control(f,'service','Добавить обслуживание',376,22,248,'wrench','primary',42)
}
function wrap(p,name,v,x,y,w,sz,col,limit){
 let a=[],s='';for(let word of v.split(/\s+/)){if((s+word).length>w/(sz*.57)&&s){a.push(s);s=''}s+=(s?' ':'')+word}if(s)a.push(s);
 a.slice(0,limit).forEach((l,i)=>txt(p,name,l,x,y+i*21,w,sz,col))
}
const hardwareNames=['Процессор','Оперативная память','Накопитель','Видеокарта','Операционная система'];
const works=['Профилактика','Диагностика','Ремонт','Обновление ПО'];
function startForm(s,mode){
 s.form=mode;s.errors={};s.menu='';let r=get(s);
 s.draft=mode==='new'?{model:'',inv:'',room:'',status:statuses[0],issue:'',hw:['','','','','']}:mode==='service'?{date:today,kind:works[0],desc:'',author:TECH_NAME,issue:r.issue,status:statuses[0]}:Object.assign({},r,{status:statuses[r.status],hw:r.hw.slice()})
}
function field(p,s,key,label,x,y,w,ph,options,ht=40){
 let d=s.draft, value=key.startsWith('hw')?d.hw[+key[2]]:d[key],err=s.errors[key];
 let o=group(p,'Field / '+key,x,y,w,ht+48);
 txt(o,'Label',label,0,9,w,14,ink,true);
 let b=group(o,'Input',0,26,w,ht,white,8,err?'#D53540':edge,'fill:'+key);
 if(ht===40)txt(b,'Value',value||ph,12,20,w-(options||key==='date'?48:24),14,value?ink:mut);
 else wrap(b,'Value',value||ph,12,21,w-24,14,value?ink:mut,Math.floor((ht-6)/21));
 if(options||key==='date')ic(b,options?'down':'date',w-30,20,17);
 b.input={key,options,ph,value,ht};
 if(err)txt(o,'Validation',err,1,ht+40,w,12,'#B42835',true);
}
function form(root,s){
 dim(root,'cancel');
 let d=s.draft,m=s.form,service=m==='service',edit=m==='edit',r=get(s);
 let h=service?(d.status===statuses[0]?604:710):752,w=service?650:762;
 let p=group(root,'Dialog / '+(service?'Service':edit?'Edit':'New'),(1440-w)/2,(900-h)/2,w,h,white,16);p.shadow=true;
 txt(p,'Title',service?'Добавить обслуживание':edit?'Редактировать компьютер':'Добавить компьютер',30,38,w-100,23,ink,true);exitBtn(p,w,38,'cancel');
 rule(p,0,76,w);
 if(service){
 let box=group(p,'Device summary',30,98,590,72,paper,10);ic(box,'pc',18,36,23);txt(box,'Model',r.model,54,24,320,15,ink,true);
 txt(box,'Inventory',r.inv+'   ·   Класс '+r.room,54,48,310,14,sub);chip(box,r,376,36);
 field(p,s,'date','Дата обслуживания *',30,192,285,'ДД.ММ.ГГГГ');field(p,s,'kind','Вид работ *',335,192,285,'Выберите вид работ',works);
 field(p,s,'desc','Выполненные работы *',30,280,590,'Опишите, что было сделано',null,84);
 field(p,s,'status','Состояние после обслуживания *',30,414,285,'',statuses);
 field(p,s,'author','Исполнитель *',335,414,285,'Фамилия и инициалы');
 if(d.status!==statuses[0])field(p,s,'issue','Проблема *',30,503,590,'Что необходимо устранить?',null,60);
 else if(r.issue)txt(p,'Implication','После сохранения проблема будет закрыта.',30,505,590,13,sub);
 }else{
 field(p,s,'inv','Инвентарный номер *',30,99,272,'Например, ИНВ-24037');
 field(p,s,'model','Название / модель *',322,99,410,'Введите название или модель');
 field(p,s,'room','Компьютерный класс *',30,189,272,'Выберите класс',rooms);
 field(p,s,'status','Состояние *',322,189,410,'Выберите состояние',statuses);
 field(p,s,'issue','Проблема'+(d.status!==statuses[0]?' *':''),30,279,702,'Опишите проблему, если она есть',null,64);
 rule(p,30,403,702);
 txt(p,'Section','Оборудование',30,431,305,17,ink,true);
 hardwareNames.forEach((v,i)=>field(p,s,'hw'+i,v,i<2?30+i*361:30+(i-2)*241,i<2?463:552,i<2?341:220,'Не указано'))
 }
 let f=group(p,'Actions',0,h-82,w,82);rule(f,0,0,w);
 txt(f,'Hint','* Обязательные поля',30,41,235,13,sub);
 control(f,'cancel','Отмена',w-288,20,108,'','',42);control(f,'save','Сохранить',w-168,20,138,'','primary',42)
}
function popover(root,s){
 let k=s.menu, map={room:[624,196,['Все классы',...rooms]],status:[832,254,['Все состояния',...statuses]],date:[1098,258,['Все даты',...dates]]};
 group(root,'Outside',0,0,1440,900,'',0,'','dismiss');
 let [x,w,arr]=map[k],m=group(root,'Dropdown / '+k,x,149,w,arr.length*39+12,white,10,edge);m.shadow=true;
 arr.forEach((v,i)=>{
 let sel=s[k]===v||(!i&&!s[k]),o=group(m,'Option / '+v,6,6+i*39,w-12,39,sel?pale:'',6,'','option:'+i);
 txt(o,'Value',k==='room'&&i?'Класс '+v:v,10,19,w-49,14,sel?brand:ink,sel);if(sel)ic(o,'check',w-43,19,17,brand)
 })
}
function render(s){
 let root=group(null,'УчетПК',0,0,1440,900,paper);
 nav(root);table(root,s);
 if(s.menu)popover(root,s);
 if(s.tab&&!s.form)panel(root,s);
 if(s.form)form(root,s);
 if(s.msg){
 let a=group(root,'Toast / Success',934,793,442,56,'#243042',10,'','dismiss');a.shadow=true;
 let b=group(a,'Check',16,16,24,24,'#228361',12);ic(b,'check',3,12,18,white);
 txt(a,'Message',s.msg,53,28,349,14,white,true);ic(a,'close',404,28,18,white)
 }return root
}
