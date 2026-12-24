function validate(s){
 let d=s.draft,e={};
 if(s.form==='service'){
 let a=d.date.split('.'),time=new Date(+a[2],+a[1]-1,+a[0]);
 if(!/^\d\d\.\d\d\.\d{4}$/.test(d.date)||time.getDate()!==+a[0]||time.getMonth()!==+a[1]-1||time.getFullYear()!==+a[2]||time>new Date())e.date='Укажите верную дату не позже сегодня';
 if(!d.author.trim())e.author='Укажите исполнителя';
 if(d.status!==statuses[0]&&!d.issue.trim())e.issue='Укажите проблему';
 if(!d.desc.trim())e.desc='Опишите выполненные работы';
 }else{
 if(!d.inv.trim())e.inv='Введите инвентарный номер';
 else if(s.db.some(r=>r.inv.toUpperCase()===d.inv.trim().toUpperCase()&&(s.form==='new'||r.id!==s.id)))e.inv='Этот номер уже занят';
 if(!d.model.trim())e.model='Введите название или модель';
 if(!d.room)e.room='Выберите компьютерный класс';
 if(d.status!==statuses[0]&&!d.issue.trim())e.issue='Укажите проблему для выбранного состояния';
 if(d.status===statuses[0]&&d.issue.trim())e.issue='Измените состояние или очистите описание проблемы'
 }
 s.errors=e;return !Object.keys(e).length
}
function save(s){
 if(!validate(s))return;
 let d=s.draft,r=get(s),k=statuses.indexOf(d.status);
 if(s.form==='service'){
 r.status=k;r.issue=k?d.issue.trim():'';
 r.history.unshift([d.date,d.kind,d.desc.trim(),d.author.trim()]);r.history.sort((a,b)=>a[0].split('.').reverse().join('').localeCompare(b[0].split('.').reverse().join(''))*-1);
 r.date=r.history[0][0];s.msg='Обслуживание добавлено · '+r.inv
 }else{
 if(s.form==='new'){
 r={id:Math.max(36,...s.db.map(v=>v.id))+1,history:[],date:''};s.db.unshift(r);s.id=r.id;s.room=s.status=s.q=s.date='';s.onlyIssues=false;s.page=0;s.msg='Компьютер добавлен · '+d.inv.trim()
 }else s.msg='Изменения сохранены · '+d.inv.trim();
 Object.assign(r,{inv:d.inv.trim(),model:d.model.trim(),room:d.room,status:k,issue:d.issue.trim(),hw:d.hw.slice()})
 }
 s.form=s.tab='';s.page=Math.max(0,Math.min(s.page,Math.ceil(filtered(s).length/12)-1));
 if(!filtered(s).includes(r))s.id=null;
}
function run(a){
 let [key,val]=a.split(':'),v=+val;s.msg='';
 if(key==='home'||key==='reset')s=Object.assign(init(),{db:s.db,id:s.db.some(r=>r.id===2)?2:null});
 if(key==='issues'){s.onlyIssues=true;s.status='';s.id=null;s.page=0}
 if(key==='maintenance'){if(get(s)){s.histPage=0;s.tab=tabs[2]}else s.msg='Сначала выберите компьютер'}
 if(key==='dismiss')s.menu='';
 if(key==='filter'&&val!=='q')s.menu=val;
 if(key==='option'){if(s.menu==='status')s.onlyIssues=false;s[s.menu]=v?({room:rooms,status:statuses,date:dates})[s.menu][v-1]:'';s.menu='';s.page=0;s.id=null}
 if(key==='clear'){s.q='';s.page=0;s.id=null}
 if(key==='select')s.id=s.id===v?null:v;
 if(key==='deselect')s.id=null;
 if(key==='page'){s.page=v;s.id=null}
 if(key==='histNext')s.histPage=Math.min(Math.floor((get(s).history.length-1)/4),(s.histPage||0)+1);
 if(key==='histPrev')s.histPage=Math.max(0,(s.histPage||0)-1);
 if(key==='row'){s.histPage=0;s.id=v;s.tab=tabs[0]}
 if(key==='back')s.tab='';
 if(key==='tab')s.tab=tabs[v];
 if(['new','edit','service'].includes(key))startForm(s,key);
 if(key==='cancel')s.form='';
 if(key==='save'){s.histPage=0;s=commitChange(s,save)}
 if(key==='delete'&&get(s)&&confirm('Удалить '+get(s).inv+' из реестра вместе с историей?')){
 s=commitChange(s,s=>{s.db=s.db.filter(r=>r.id!==s.id);s.id=null;s.page=0;s.msg='Компьютер удалён'})}
 if(key==='export'){
 let csv=[['ID','Инв. номер','Название / модель','Класс','Состояние','Последнее обслуживание','Проблемы'],...filtered(s).map(r=>[r.id,r.inv,r.model,r.room,statuses[r.status],r.date,r.issue])].map(row=>row.map(field=>'"'+String(field).replace(/^([=+@-])/,"'$1").replace(/"/g,'""')+'"').join(';')).join('\r\n');
 let el=document.createElement('a');el.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));el.download='UchetPK.csv';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
 }
 paint();clearTimeout(timer);if(s.msg)timer=setTimeout(()=>{s.msg='';paint()},3200)
}
if(typeof window!=='undefined')window.onkeydown=e=>{
 if(e.key==='Escape')run(s.form?'cancel':s.tab?'back':s.menu?'dismiss':'clear');
 if(e.key==='Enter'&&e.target.dataset.a)e.target.click();
}
