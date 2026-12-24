const vm=require('vm'),fs=require('fs'),assert=require('assert');
class E {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={}}
 set innerHTML(t){this.children=[]}
 setAttribute(){}
 appendChild(x){this.children.push(x)}
 click(){this.onclick({stopPropagation(){}})}
 focus(){}
 setSelectionRange(){}
 add(o){}
 all(){return [this,...this.children.flatMap(n=>n.all())]}
}
const stage=new E('stage'),find=(q)=>stage.all().find(q);
let context={Option:function(){},innerWidth:1440,innerHeight:900,window:{},setTimeout(){},clearTimeout(){},document:{getElementById:()=>stage,createElement:t=>new E(t),querySelector:()=>find(e=>e.name==='q')}};
let saved=null,fail=false,alerts=[];
context.localStorage={getItem:()=>saved,setItem:(key,v)=>{if(fail)throw Error('quota');saved=v}};
context.alert=m=>alerts.push(m);
context.confirm=()=>true;
let code=['ui','storage','actions','browser'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n');
vm.createContext(context);vm.runInContext(code,context);
const press=a=>{const b=find(e=>e.dataset.a===a);assert(b,'missing '+a);b.click()},fill=(k,val)=>{const e=find(e=>e.name===k);assert(e,k);e.value=val;e.oninput()},query=q=>vm.runInContext(q,context);
press('filter:room');press('option:1');press('row:2');press('tab:1');press('tab:3');press('tab:0');press('service');assert(query("s.draft.author===TECH_NAME&&TECH_NAME==='А. Кузнецов'"));press('save');assert(query('s.errors.desc'));fill('author','');press('save');assert(query('s.errors.author'));fill('author','И. Петров');fill('desc','Очистка');press('save');assert(query("s.room==='304'&&get(s).date===today&&!get(s).issue&&!s.tab&&!s.form"));press('row:2');press('tab:2');assert(query("get(s).history[0][2]==='Очистка'"));press('back');press('reset');
fill('q','инв-24001');assert.equal(query('filtered(s).length'),1);press('row:1');press('edit');fill('status','Требует обслуживания');press('save');assert(query('s.errors.issue'));fill('issue','Нет изображения');press('save');assert(query("get(s).status===1&&get(s).issue==='Нет изображения'"));press('reset');
press('new');press('save');assert.equal(query("Object.keys(s.errors).length"),3);fill('inv','ИНВ-24001');fill('model','Dell OptiPlex 7020');fill('room','304');press('save');assert(query('s.errors.inv'));fill('inv','ИНВ-24037');fill('hw0','Intel Core i5');press('save');assert(query("s.db.length===37&&s.db[0].inv==='ИНВ-24037'"));press('row:37');press('tab:1');assert(query("get(s).hw[0]==='Intel Core i5'"));press('back');
assert(query("loadRegistry().db.find(r=>r.id===2).history[0][3]==='И. Петров'"));query('s=init();paint()');press('filter:status');press('option:2');assert.equal(query('filtered(s).length'),9);press('row:2');press('tab:2');press('service');press('cancel');assert(query("s.tab===tabs[2]"));press('service');fill('author','А. Смирнов');fill('desc','Тест');fill('date','31.11.2026');press('save');assert(query('s.errors.date'));fill('date',query('today'));press('save');assert.equal(query('filtered(s).length'),8);assert(query('s.id===null'));press('reset');press('filter:date');press('option:1');assert(query("filtered(s).every(r=>r.date.includes('12.2026'))"));press('reset');fill('q','asus');assert.equal(query('filtered(s).length'),6);
console.log('HTML / mock DOM: A B C D + date, class, history, validation, cancel, model, inventory passed');
press('reset');press('row:1');press('service');fill('status','В ремонте');
fill('desc','Диагностика');fill('author','Петров');press('save');assert(query('s.errors.issue'));
fill('issue','Не включается');fail=true;
const before=saved;press('save');assert.equal(before,saved);
assert(alerts.length===1 && query("s.form==='service'&&s.draft.author==='Петров'&&get(s).status===0"));
fail=false;press('save');assert(query("loadRegistry().db[0].status===2"));
press('issues');assert(query('filtered(s).every(r=>r.issue)'));
press('row:1');press('back');press('delete');assert(query('!loadRegistry().db.some(r=>r.id===1)'));
console.log('Storage: reload, author, failed writes, retry and deletion passed');
// История: запись задним числом не сдвигает максимальную дату и не портит старые записи
query('s=init();paint()');
const histId=query('s.db.find(r=>r.status===0&&r.history.length>=3).id');query('s.id='+histId);
const histMax=query('get(s).date');
press('service');fill('desc','Замена термопасты');fill('author','К. Иванова');fill('date','15.08.2026');press('save');
const re=vm.runInContext("loadRegistry().db.find(r=>r.id==="+histId+")",context);
assert(re.date===histMax,'максимальная дата должна остаться прежней');
assert(re.history[0][0]===histMax&&re.history[0][3]===undefined,'старая запись сохранена первой');
assert(re.history.some(h=>h[0]==='15.08.2026'&&h[3]==='К. Иванова'),'задним числом добавлена с исполнителем');
assert(re.history.length===4,'все прежние записи на месте');
console.log('History: backdated entry keeps max date, order and old authors');
