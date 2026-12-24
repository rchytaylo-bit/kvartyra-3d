// Ціни майстрів: форма, надсилання посиланням і порівняння. Обсяги у WK, їх пише kosht.py
// form(el)      форма для майстра: ціна за одиницю × обсяг, кнопка «Надіслати»
// compare(el)   таблиця власника: майстри поруч, сума за обраними
export const WK=[
{"id": "mulyar", "l": "m", "t": "Муляр","r":[
 ["m1", "Стіна гардеробної, блок 100 мм", "м²", 6.4, "з кріпленням до сусідніх стін"],
 ["m2", "Перемичка над дверима", "шт.", 1, ""],
 ["m3", "Розширити проріз санвузла", "шт.", 1, "на 30–40 мм, якщо замір це підтвердить"],
 ["m4", "Звузити проріз спальні", "шт.", 1, "на 20–40 мм, якщо замір це підтвердить"]]},
{"id": "elektryk", "l": "e", "t": "Електрик","r":[
 ["e1", "Підрозетник: отвір і коробка", "шт.", 43, "глибокі, 60 мм"],
 ["e2", "Вивід кабелю під прилад", "шт.", 13, "разом із розеткою 32 А для варильної поверхні"],
 ["e3", "Кабель під стелею, у гофрі", "м", 168, ""],
 ["e4", "Кабель по стінах, під штукатурку", "м", 134, "без штроб"],
 ["e5", "Отвори в перегородках під кабелі", "шт.", 6, "О1–О6, аркуш 4"],
 ["e6", "Щит на 48 модулів: поставити корпус", "шт.", 1, "накладний"],
 ["e7", "Щит: автомати, реле, захист, увід", "шт.", 16, "поставити, підключити, підписати"],
 ["e8", "Розетка, вимикач, терморегулятор", "шт.", 43, "поставити механізм і рамку"],
 ["e9", "Точковий світильник", "шт.", 15, ""],
 ["e10", "Підвіс над столом", "шт.", 1, ""],
 ["e19", "Люстра в спальні", "шт.", 1, "зібрати й підключити"],
 ["e20", "Бра біля ліжка", "шт.", 2, ""],
 ["e11", "Світильник на трек", "шт.", 4, "разом із треком 2 м"],
 ["e12", "Світлодіодна стрічка в профілі", "м", 11.2, "разом із чотирма блоками живлення"],
 ["e13", "Рушникосушарка електрична", "шт.", 1, ""],
 ["e14", "Витяжка санвузла", "шт.", 1, "з отвором у вентканал"],
 ["e15", "Дзеркало з підсвіткою", "шт.", 1, "повісити й підключити"],
 ["e16", "Варильна поверхня: підключити", "шт.", 1, ""],
 ["e17", "Зрівнювання потенціалів у санвузлі", "компл.", 1, ""],
 ["e18", "Вимірювання і протокол", "компл.", 1, ""]]},
{"id": "santekhnik", "l": "s", "t": "Сантехнік","r":[
 ["s1", "Ввід опалення: 2 крани, фільтр, злив", "шт.", 4, ""],
 ["s2", "Труба опалення в підлозі", "м", 32, "з ізоляцією"],
 ["s3", "Отвори в перегородках під труби", "шт.", 7, "Т1–Т3, аркуш 4, із гільзами на опалення"],
 ["s4", "Радіатор", "шт.", 2, "повісити й підключити"],
 ["s5", "Опресування з актом", "раз", 1, ""],
 ["s6", "Ввід води: лічильники, фільтри, редуктори", "компл.", 1, "якщо їх не поставив забудовник"],
 ["s7", "Точка води", "шт.", 11, ""],
 ["s8", "Точка каналізації", "шт.", 6, ""],
 ["s9", "Рама підвісного унітаза", "шт.", 1, ""],
 ["s10", "Унітаз і кнопка", "шт.", 1, ""],
 ["s11", "Ванна", "шт.", 1, ""],
 ["s12", "Душова система зі змішувачем", "шт.", 1, ""],
 ["s13", "Шторка на ванну", "шт.", 1, "скло"],
 ["s14", "Раковина з тумбою, мийка кухні", "шт.", 2, ""],
 ["s15", "Змішувач на раковину й мийку", "шт.", 2, ""],
 ["s16", "Гігієнічний душ прихований", "шт.", 1, ""],
 ["s17", "Пралка, посудомийка", "шт.", 2, "підключити"]]},
{"id": "shtukatur", "l": "h", "t": "Штукатур","r":[
 ["h1", "Гіпсова штукатурка машинна", "м²", 122.3, "з ґрунтом, маяками й сіткою на стиках"],
 ["h2", "Цементна штукатурка санвузла", "м²", 20.7, "з ґрунтом і маяками"],
 ["h3", "Відкоси вікон і прорізу кухні", "м", 14.5, "з кутником"],
 ["h4", "Утеплення балконної зони", "м²", 11.8, "стіни 8.1 м², підлога 3.7 м²"],
 ["h5", "Напівсуха стяжка 6 см", "м²", 43.8, "з плівкою, стрічкою й затиранням"]]},
{"id": "plytochnyk", "l": "p", "t": "Плиточник","r":[
 ["p1", "Плитка 60×60 на підлогу", "м²", 24.5, "з ґрунтом і затиркою"],
 ["p2", "Плитка 60×60 на стіни", "м²", 21.1, "з ґрунтом і затиркою"],
 ["p3", "Гідроізоляція", "м²", 10.3, "два шари зі стрічкою"],
 ["p4", "Короби з гіпсокартону", "м²", 1.6, "навколо унітаза і труби під раковиною"],
 ["p5", "Мат теплої підлоги", "м²", 1.5, "у шар клею"],
 ["p6", "Люк під плитку", "шт.", 1, "40×40 см"],
 ["p7", "Отвір у плитці", "шт.", 17, "8 води, 3 каналізації, 6 електрики"],
 ["p8", "Запил кутів під 45°", "м", 2, "ребра короба"]]},
{"id": "malyar", "l": "f", "t": "Маляр","r":[
 ["f1", "Шпаклівка під фарбу", "м²", 121, "два шари, ґрунт, шліфування, кутники"],
 ["f2", "Фарбування у два шари", "м²", 121, ""],
 ["f3", "Відкоси: шпаклівка й фарба", "м", 14.5, ""]]},
{"id": "steli", "l": "c", "t": "Натяжні стелі", "n": "Ціна з матеріалом: полотно, профіль і закладні ваші.","r":[
 ["c1", "Полотно з монтажем", "м²", 44.3, "матове біле, п'ять кімнат"],
 ["c2", "Тіньовий профіль", "м", 59, "чорний, по периметру"],
 ["c3", "Закладна під світильник", "шт.", 15, ""],
 ["c4", "Закладна під підвіс, люстру і трек", "шт.", 3, ""],
 ["c5", "Закладна під карниз", "шт.", 2, ""],
 ["c6", "Ніша для штор", "м", 6.3, "дві, з полицею під світлодіодну стрічку"]]},
{"id": "pidloha", "l": "l", "t": "Ламінат і двері","r":[
 ["l1", "Ламінат", "м²", 19.7, "з підкладкою"],
 ["l2", "Плінтус", "м", 40, ""],
 ["l3", "Міжкімнатні двері", "шт.", 3, "коробка, полотно, лиштва, замок"]]},
{"id": "inshe", "l": "i", "t": "Після ремонту","r":[
 ["i1", "Вивезти сміття машиною", "рейс", 1, "1.5 т, з вантажниками"],
 ["i2", "Прибирання після ремонту", "м²", 43.8, ""],
 ["i3", "Карниз дворядний", "шт.", 2, "повісити"],
 ["i4", "Телевізор на стіну", "шт.", 2, "повісити"],
 ["i5", "Зібрати ліжко", "шт.", 1, ""]]},
{"id": "mebli", "l": "k", "t": "Меблі на замовлення", "n": "Ціна з матеріалами, доставкою й монтажем.", "x": 1,"r":[
 ["k1", "Кухня буквою «Г» із сервантом і стіновою панеллю", "компл.", 1, ""],
 ["k2", "Гардеробна система", "компл.", 1, ""],
 ["k3", "Шафа, лавка й панель у коридор", "компл.", 1, ""],
 ["k4", "Тумба під телевізор", "шт.", 1, ""],
 ["k5", "Стелаж", "шт.", 1, ""],
 ["k6", "Рейкова панель: закріпити", "шт.", 1, "панель купуємо ми"],
 ["k7", "Тумба біля ліжка", "шт.", 2, ""]]}];
const SITE='https://rchytaylo-bit.github.io/kvartyra-3d/',AREA=43.8;
const inClaude=!!(self.claude&&self.claude.use);
const base=()=>/github\.io$/.test(location.hostname)?location.origin+location.pathname.replace(/[^/]*$/,''):SITE;
const ALL=new Map(WK.flatMap(w=>w.r.map(r=>[r[0],r]))),LUMP=new Set([...WK.map(w=>w.l+'0'),'x0']);

/* ---- числа й текст ---- */
const nf=new Intl.NumberFormat('uk',{maximumFractionDigits:0}),uf=new Intl.NumberFormat('uk',{maximumFractionDigits:2});
const n0=v=>nf.format(Math.round(v)),grn=v=>n0(v)+' грн',pr=v=>uf.format(v).replace(',','.');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=s=>{s=String(s).replace(/[\s\u00a0\u202f]/g,'').replace(',','.');if(s==='')return null;return /^\d{1,8}(\.\d{0,2})?$/.test(s)?+s:NaN};
const pl=(n,a,b,c)=>{const x=n%10,y=n%100;return x===1&&y!==11?a:x>1&&x<5&&(y<12||y>14)?b:c};
const rob=n=>n+' '+pl(n,'робота','роботи','робіт');
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const nid=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>'abcdefghijkmnpqrstuvwxyz23456789'[b&31]).join('');

/* ---- кошторис: {i,n,t,s,d,c,p:{id:ціна}}. Нуль у ціні: робота входить в іншу ---- */
export function calc(o){
  const g={};let sum=0,extra=0,miss=0,cnt=0;
  for(const w of WK){
    const L=o.p[w.l+'0'];let s=0,c=0;const m=[];
    for(const r of w.r){const v=o.p[r[0]];if(v==null)m.push(r[0]);else{c++;s+=v*r[3]}}
    const on=L!=null||c>0;g[w.id]={on,lump:L!=null,s:L??s,c,m:L!=null?[]:m};
    if(on){if(w.x)extra+=L??s;else{sum+=L??s;miss+=L!=null?0:m.length}cnt+=L!=null?1:c}}
  return{g,sum,extra,miss,cnt,all:o.p.x0??null}}

const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-0').replace(/\//g,'-1').replace(/=+$/,'');
const ub64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-0/g,'+').replace(/-1/g,'/')),c=>c.charCodeAt(0)));
const code=o=>'k1.'+o.i+'.'+Object.entries(o.p).map(([k,v])=>k+'-'+String(v).replace('.','d')).join('')+'.'+b64(JSON.stringify([o.n,o.t,o.s,o.d,o.c]))+'.0';
const link=o=>base()+'koshtorys.html#'+code(o);
export function read(text){ // усі кошториси, які є в тексті або в адресі: k1.<номер>.<робота-ціна…>.<контакти>.0
  const out=[];
  for(const m of String(text).matchAll(/k1\.([a-z0-9]{4,16})\.([a-z0-9-]*)\.([A-Za-z0-9-]*)(?:\.0)?/g)){
    const p={};for(const[,k,v]of m[2].matchAll(/([a-z]\d+)-(\d+(?:d\d+)?)/g)){const q=num(v.replace('d','.'));if((ALL.has(k)||LUMP.has(k))&&q!=null&&!isNaN(q))p[k]=q}
    let a=[];try{a=JSON.parse(ub64(m[3]))}catch{}
    if(!Array.isArray(a))a=[];const f=(i,n)=>typeof a[i]==='string'?a[i].slice(0,n):'';
    if(Object.keys(p).length)out.push({i:m[1],n:f(0,60)||'Без імені',t:f(1,40),s:f(2,60),d:f(3,40),c:f(4,600),p})}
  return out}
function message(o){
  const c=calc(o),L=['Ціни на роботу, квартира 43.8 м², Львів',[o.n,o.t].filter(Boolean).join(', ')];
  for(const w of WK){const g=c.g[w.id];if(g.on)L.push(w.t+': '+grn(g.s)+(g.m.length?`, без ціни ${rob(g.m.length)}`:''))}
  if(c.all!=null)L.push('За всі роботи одним числом: '+grn(c.all));
  else if(WK.filter(w=>!w.x&&c.g[w.id].on).length>1)L.push('Разом за роботу: '+grn(c.sum)+(c.extra?' (без меблів)':''));
  if(o.s)L.push('Можу почати: '+o.s);if(o.d)L.push('Скільки днів: '+o.d);if(o.c)L.push('Коментар: '+o.c);
  return L.join('\n')+'\n\nУсі ціни: '+link(o)}
async function copy(t,area){
  try{await navigator.clipboard.writeText(t);return true}
  catch{if(area){area.hidden=false;area.value=t;area.focus();area.select()}return false}}

/* ---- вигляд ---- */
const CSS=`:host{display:block;--ln:#cdd2c8;--ac:#974113;--tx:#1c241f;--dm:#55605a;--pg:#f3f1ea;--pn:#e6e8df;--ok:#d5e2d2;font:17px/1.45 "Golos Text",system-ui,sans-serif;color:var(--tx);color-scheme:light}
*{box-sizing:border-box;min-width:0}h2,h3,h4,p{margin:0;font-weight:600;line-height:1.2}p{font-weight:400;line-height:1.45}h3{font-size:22px}[hidden]{display:none!important}
button,input,textarea{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid var(--ac);outline-offset:2px}a{color:var(--ac);text-underline-offset:3px}
.fl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:12px 4px;margin:0 -4px}.fl button,.b2{flex:none;min-height:46px;padding:0 13px;border:2px solid var(--ln);border-radius:8px;background:none;font-weight:600}.fl button[aria-pressed=true]{background:var(--tx);border-color:var(--tx);color:var(--pg)}
.go,.b3{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;border-radius:8px;font-weight:600;border:2px solid var(--ac);background:none;color:var(--ac)}.go{background:var(--ac);color:#fff}.go:hover{background:#7d340e}.lk{border:0;background:none;padding:0;min-height:44px;color:var(--ac);text-decoration:underline;text-underline-offset:3px}
::placeholder{color:#6b756d;opacity:1}input,textarea{width:100%;min-height:48px;border:1px solid #9aa39a;border-radius:6px;background:#fff;padding:0 12px}textarea{padding:10px 12px;resize:vertical}input[aria-invalid=true]{border:2px solid #b3261e;background:#fdf1ef}
.d{color:var(--dm);max-width:74ch}.er{color:#a02318;font-weight:600}
/* форма */
.g{margin-top:34px;scroll-margin-top:70px}.gh{display:flex;align-items:baseline;gap:6px 16px;flex-wrap:wrap;border-bottom:2px solid var(--tx);padding-bottom:8px}.gh p{flex:1;color:var(--dm);font-size:15px}.gh strong{font-size:20px;white-space:nowrap}
.g>.d{margin-top:8px}.f{width:100%;border-collapse:collapse}.f th{font-weight:600;font-size:15px;text-align:left;padding:10px 14px 8px 0}.f td{padding:8px 14px 8px 0;border-top:1px solid var(--ln);vertical-align:middle}.f small{display:block;color:var(--dm);font-size:14px;line-height:1.3}
.f .q{white-space:nowrap;width:110px}.f .pr{width:170px}.f .m{width:140px;text-align:right;white-space:nowrap;padding-right:0;font-weight:600}.f th.m{text-align:right}.f .m.no{font-weight:400;color:var(--dm)}.f input{text-align:right}
.lu{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;margin-top:12px}.lu label{flex:1 1 230px;color:var(--dm)}.lu input{width:156px;margin-right:154px;text-align:right}
.g.lp .f{opacity:.45}
.me{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:40px}.me label{display:block;font-weight:600;font-size:16px}.me input,.me textarea{margin-top:6px;font-weight:400}.me .w{grid-column:1/-1}
.tot{position:sticky;bottom:0;z-index:4;display:flex;align-items:center;gap:8px 20px;flex-wrap:wrap;margin:26px -14px 0;padding:12px 14px;background:var(--tx);color:var(--pg);border-radius:10px 10px 0 0}.tot div{flex:1 1 180px}.tot strong{display:block;font-size:24px;line-height:1.15}.tot span{font-size:15px;color:#cdd4cc}.tot .go{border-color:#f0a868;background:#f0a868;color:#1c241f}.tot .go:hover{background:#ffc08a}.tot i{font-style:normal;white-space:pre}
.tot p{flex:1 0 100%;padding-bottom:8px;border-bottom:1px solid #4a564d}.tot p:empty{display:none}.tot .er{color:#ffb9a3}.af{display:flex;align-items:center;gap:4px 18px;flex-wrap:wrap;margin-top:10px}.af p{flex:1 1 260px}.en{justify-content:flex-end}
/* порівняння */
.big{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 36px;align-items:end;margin:18px 0 0;padding:22px 24px;background:var(--tx);color:var(--pg);border-radius:10px}.big strong{display:block;font-size:clamp(30px,5vw,46px);line-height:1.05;white-space:nowrap}.big span{color:#cdd4cc}.big p{max-width:62ch;color:#e4e7e0}
.nw{margin-top:18px;padding:20px 22px;background:var(--ok);border-radius:10px}.nw .af{margin-top:14px}
.hw{list-style:none;counter-reset:s;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.hw li{counter-increment:s;padding:18px 20px;background:var(--pn);border-radius:10px;display:flex;flex-direction:column;gap:12px;align-items:flex-start}.hw li>p::before{content:counter(s) ". ";font-weight:600;color:var(--ac)}.hw li>:last-child{margin-top:auto}.pa{display:flex;gap:8px;width:100%}.pa textarea{height:48px;resize:none;white-space:pre;overflow:hidden}.pa .b3{flex:none}
.sc{overflow-x:auto;margin-top:22px;border:1px solid var(--ln);border-radius:10px;background:#fbfaf6}.t{border-collapse:separate;border-spacing:0;width:100%}.t th,.t td{padding:10px 14px;text-align:right;vertical-align:top;border-bottom:1px solid var(--ln);white-space:nowrap}
.t tr>:first-child{position:sticky;left:0;z-index:1;text-align:left;white-space:normal;background:#fbfaf6;min-width:240px;max-width:380px}.t thead th{vertical-align:bottom;font-weight:600;background:var(--pn)}.t thead th:first-child{background:var(--pn)}.t small{display:block;font-weight:400;font-size:14px;line-height:1.3;color:var(--dm)}.t thead th small{white-space:normal}.t td small{white-space:normal;max-width:150px;margin-left:auto}
.t .o{min-width:150px}.t .gr>*{font-weight:600}.t .gr button{border:0;background:none;padding:0;text-align:left;font-weight:600;min-height:28px}.t .gr button.x::before{content:"";display:inline-block;width:8px;height:8px;margin:0 10px 2px 2px;border:solid var(--ac);border-width:0 2px 2px 0;transform:rotate(-45deg);transition:transform .15s}.t .gr button.x[aria-expanded=true]::before{transform:rotate(45deg)}
.t .gr td button{text-align:right;padding:6px 10px;margin:-6px -10px;border-radius:8px;border:2px solid transparent}.t .gr td button:hover{border-color:var(--ac)}.t .gr td button[aria-pressed=true]{background:var(--ok);border-color:#5d8157}.t .rw>*{font-size:16px}.t .rw>:first-child{padding-left:32px}.t .lo{color:#2f6a2a;font-weight:600}
.t .to>*{font-weight:600;font-size:18px;background:var(--pn);border-bottom:0}.t .to>:first-child{background:var(--pn)}.t .ex>*{border-top:12px solid var(--pg)}.t .ac{display:flex;gap:14px;justify-content:flex-end}.t .lk{font-weight:400;font-size:15px;min-height:36px}
dialog{border:0;padding:0;width:min(1080px,100%);height:100%;max-width:none;max-height:none;margin:0 auto;background:var(--pg);color:var(--tx)}dialog::backdrop{background:#1c241fcc}.dh{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:14px;padding:10px 22px;background:var(--pg);border-bottom:1px solid var(--ln)}.dh h3{flex:1}.dh button{min-width:48px;min-height:48px;border:0;border-radius:8px;background:var(--pn);font-size:24px;line-height:1}.db{padding:8px 22px 0}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
@media(max-width:860px){.me{grid-template-columns:1fr 1fr}.hw{grid-template-columns:minmax(0,1fr)}.big{grid-template-columns:minmax(0,1fr);padding:18px}}
@media(max-width:700px){:host{font-size:16px}.f thead{display:none}.f,.f tbody{display:block}.f tr{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(86px,auto);gap:4px 10px;align-items:center;padding:12px 0;border-top:1px solid var(--ln)}.f td{border:0;padding:0;width:auto!important}.f .n{grid-column:1/-1}.f .q::after{content:" ×";color:var(--dm)}.f .q{min-width:74px}
.lu input{flex:1 1 130px;margin-right:0}.tot{margin-inline:-16px;padding-inline:16px;border-radius:0}.tot .go{flex:0 0 auto;padding:0 18px}.tot i{display:none}.t th,.t td{padding:9px 8px}.t tr>:first-child{width:144px;min-width:144px;max-width:144px;overflow-wrap:anywhere}.t .rw>:first-child{padding-left:11px}.t .rw>*{font-size:15px}.t .ac{flex-direction:column;align-items:flex-end;gap:0}.t .o{min-width:104px;white-space:normal}.t small{font-size:13px}.t .gr td button{padding:6px;margin:-6px}.t .to>*{font-size:16px}.t .gr button.x::before{margin-right:7px}.nw{padding:16px}.db,.dh{padding-inline:16px}}
@media(max-width:420px){.me{grid-template-columns:minmax(0,1fr)}}`;
const host=(el,inner)=>{const r=el.shadowRoot||el.attachShadow({mode:'open'});r.innerHTML='<style>'+CSS+'</style>'+inner;return r};

/* ---- форма ---- */
export function form(el,o={}){
  const own=!!o.done,K=o.key||'kv43f';
  let st=o.init?structuredClone(o.init):own?{}:LS.get(K,{});st={i:st.i||nid(),n:st.n||'',t:st.t||'',s:st.s||'',d:st.d||'',c:st.c||'',p:st.p&&typeof st.p==='object'?st.p:{}};
  const share=!own&&!inClaude&&!!navigator.share;
  const row=r=>`<tr><td class="n">${esc(r[1])}${r[4]?`<small>${esc(r[4])}</small>`:''}</td><td class="q">${r[3]} ${esc(r[2])}</td><td class="pr"><input data-k="${r[0]}" inputmode="decimal" autocomplete="off" enterkeyhint="next" maxlength="11" placeholder="грн/${esc(r[2])}" aria-label="Ціна за ${esc(r[2])}, грн: ${esc(r[1])}"></td><td class="m no"></td></tr>`;
  const r=host(el,`<div class="fl" role="group" aria-label="Які роботи показати"><button data-w="" aria-pressed="true">Усі роботи</button>${WK.map(w=>`<button data-w="${w.id}" aria-pressed="false">${esc(w.t)}</button>`).join('')}</div>
<p class="d"><span id="hp">Ціна лише за роботу, матеріали купуємо ми. </span>${own?'Робота входить в іншу ціну: впиши 0. Ціни немає: лиши порожньо.':'Робота входить в іншу вашу ціну: впишіть 0. Не робите її: лишіть порожньо.'}</p>
${WK.map(w=>`<section class="g" data-w="${w.id}"><div class="gh"><h3>${esc(w.t)}</h3><p></p><strong></strong></div>${w.n?`<p class="d">${esc(w.n)}</p>`:''}<table class="f"><thead><tr><th>Робота</th><th class="q">Обсяг</th><th class="pr">Ціна за одиницю</th><th class="m">Сума</th></tr></thead><tbody>${w.r.map(row).join('')}</tbody></table><div class="lu"><label for="l${w.l}">Або одна ціна за весь розділ, грн</label><input id="l${w.l}" data-k="${w.l}0" inputmode="decimal" autocomplete="off" maxlength="11"></div></section>`).join('')}
<div class="lu" id="xa"><label for="lx">Або одна ціна за всі роботи разом, без меблів, грн</label><input id="lx" data-k="x0" inputmode="decimal" autocomplete="off" maxlength="11"></div>
<div class="me"><label>Ім'я або бригада<input name="n" autocomplete="${own?'off':'name'}" maxlength="60"></label><label>Телефон<input name="t" inputmode="tel" autocomplete="${own?'off':'tel'}" maxlength="40"></label><label>Коли ${own?'може':'можете'} почати<input name="s" maxlength="60"></label><label>Скільки днів треба<input name="d" maxlength="40"></label><label class="w">Коментар<textarea name="c" rows="2" maxlength="600"></textarea></label></div>
<div class="af en">${share?'<button class="lk" id="cp" type="button">Скопіювати текст</button>':''}<button class="lk" id="cl" type="button">Стерти все</button></div><textarea id="out" hidden readonly rows="7" aria-label="Повідомлення для власника"></textarea>
<div class="tot"><p role="status"></p><div><strong></strong><span></span></div>${own?`<button class="go" id="ok" type="button">${o.init?'Зберегти':'Додати в порівняння'}</button>`:share?'<button class="go" id="sn" type="button">Надіслати</button>':'<button class="go" id="cp" type="button">Скопіювати<i> повідомлення</i></button>'}</div>`);
  const $=s=>r.querySelector(s),$$=s=>[...r.querySelectorAll(s)],say=(t,bad)=>{const p=$('[role=status]');p.textContent=t;p.className=bad?'er':''};
  const inp=$$('input[data-k]');let cur='';
  const keep=()=>{if(!own)LS.set(K,st)};
  function sums(){
    const c=calc(st);
    for(const i of inp){const q=ALL.get(i.dataset.k);if(!q)continue;const v=st.p[q[0]],m=i.closest('tr').querySelector('.m');m.textContent=v==null?'–':v===0?'входить':grn(v*q[3]);m.classList.toggle('no',!v)}
    for(const w of WK){const s=$(`.g[data-w="${w.id}"]`),g=c.g[w.id];s.classList.toggle('lp',g.lump);s.querySelector('.gh p').textContent=g.lump?'одна ціна за розділ':`з ціною ${g.c} із ${w.r.length}`;s.querySelector('.gh strong').textContent=g.on?grn(g.s):''}
    const T=c.all??c.sum,both=c.all!=null||Object.entries(c.g).some(([k,g])=>g.on&&!WK.find(w=>w.id===k).x);
    $('.tot strong').textContent=both?'Разом '+grn(T):c.extra?'Меблі '+grn(c.extra):'Разом 0 грн';
    $('.tot span').textContent=c.all!=null?'одна ціна за всі роботи':!c.cnt?(own?'впиши першу ціну':'впишіть першу ціну'):[cur&&Object.values(c.g).filter(g=>g.on).length>1?'за всі ваші розділи':'',c.miss?'без ціни '+rob(c.miss):'усі роботи з ціною',both&&c.extra?'меблі окремо '+grn(c.extra):''].filter(Boolean).join(', ')}
  function put(){inp.forEach(i=>{const v=st.p[i.dataset.k];i.value=v==null?'':String(v);i.removeAttribute('aria-invalid')});$$('.me [name]').forEach(i=>i.value=st[i.name]||'');sums()}
  inp.forEach((i,n)=>{
    i.oninput=()=>{const v=num(i.value),k=i.dataset.k;if(Number.isNaN(v)){i.setAttribute('aria-invalid','true');delete st.p[k]}else{i.removeAttribute('aria-invalid');if(v==null)delete st.p[k];else st.p[k]=v}sums();keep();say('')};
    i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const a=inp.slice(n+1).find(x=>x.offsetParent);(a||i).focus();a?.select()}}});
  $$('.me [name]').forEach(i=>i.oninput=()=>{st[i.name]=i.value;keep();say('')});
  const flt=k=>{$$('.fl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===k));$$('.g').forEach(g=>g.hidden=!!k&&g.dataset.w!==k);$('#xa').hidden=!!k;$('#hp').hidden=own||!!(k&&WK.find(w=>w.id===k)?.n)};
  $$('.fl button').forEach(b=>b.onclick=()=>flt(b.dataset.w));
  function ready(){
    const bad=inp.find(i=>i.getAttribute('aria-invalid'));
    if(bad){flt('');bad.focus();say(own?'Тут має бути число. Виправ виділене поле.':'Тут має бути число. Виправте виділене поле.',1);return false}
    if(!Object.keys(st.p).length){say(own?'Впиши хоча б одну ціну.':'Впишіть хоча б одну ціну.',1);return false}
    if(!st.n.trim()){$('.me [name=n]').focus();say(own?'Впиши ім\'я майстра, щоб не сплутати його з іншими.':'Впишіть ім\'я, щоб власник знав, від кого ціни.',1);return false}
    return true}
  if(own)$('#ok').onclick=()=>{if(ready())o.done({...structuredClone(st),n:st.n.trim()})};
  else{
    $('#cp').onclick=async()=>{if(!ready())return;const ok=await copy(message(st),$('#out'));say(ok?'Скопійовано. Вставте в чат, звідки отримали це посилання.':'Скопіюйте текст нижче й вставте в чат, звідки отримали це посилання.')};
    if(share)$('#sn').onclick=async()=>{if(!ready())return;try{await navigator.share({text:message(st)});say('Готово. Якщо повідомлення не пішло, натисніть «Скопіювати текст» і вставте його в чат.')}catch(e){if(e.name!=='AbortError')say('Не вийшло. Натисніть «Скопіювати текст» і вставте його в чат.',1)}}}
  let sure=0;$('#cl').onclick=e=>{if(!sure){sure=1;e.target.textContent='Точно стерти?';setTimeout(()=>{sure=0;e.target.textContent='Стерти все'},4000);return}sure=0;e.target.textContent='Стерти все';st={...st,s:'',d:'',c:'',p:{}};keep();put();say('Стерто.')};
  put();
  return{show(k,chips=true){flt(k||'');cur=chips?'':k;$('.fl').hidden=!chips;sums()},get:()=>structuredClone(st)}}

/* ---- де лежать кошториси: у Claude база цієї сторінки, на сайті пам'ять браузера ---- */
const KO='kv43o',clean=o=>({n:o.n,t:o.t,s:o.s,d:o.d,c:o.c,p:o.p,u:o.u||Date.now()});
async function store(on){
  if(inClaude){
    const db=await self.claude.use('db').catch(()=>null);
    if(db){
      const col=db.collection('offers');let ok=false;const tm=setTimeout(()=>ok||on(null,'Список поки не відкрився. Перевір інтернет.'),10000);
      col.onSnapshot(s=>{ok=true;clearTimeout(tm);on(s.docs.map(d=>({p:{},...d.data(),i:d.id})).sort((a,b)=>(a.u||0)-(b.u||0)))},()=>{clearTimeout(tm);on(null,'Список недоступний. Онови сторінку.')});
      return{put:o=>col.doc(o.i).set(clean(o)),del:i=>col.doc(i).delete()}}}
  const rd=()=>LS.get(KO,[]),wr=L=>{if(!LS.set(KO,L))throw new Error('store');on(L)};
  addEventListener('storage',e=>{if(e.key===KO)on(rd())});on(rd());
  return{put:async o=>{const L=rd(),k=L.findIndex(x=>x.i===o.i),v={...clean(o),i:o.i};if(k<0)L.push(v);else L[k]=v;wr(L)},del:async i=>wr(rd().filter(x=>x.i!==i))}}

/* ---- порівняння ---- */
export function compare(el,o={}){
  const avg=o.avg||{},open=new Set();let L=[],inc=null,pick=LS.get('kv43c',{}),S=null,err='',load=true,sure=null;
  const r=host(el,`<div id="v"></div><dialog aria-labelledby="dt"><div class="dh"><h3 id="dt"></h3><button id="dx" aria-label="Закрити">×</button></div><div class="db"><div id="fm"></div></div></dialog>`);
  const $=s=>r.querySelector(s),D=$('dialog');$('#dx').onclick=()=>D.close();
  const say=(t,bad)=>{const p=$('#st');if(p){p.textContent=t;p.className=bad?'er':''}};
  const av=(w,i=1)=>{let s=0,no=0;for(const q of w.r)avg[q[0]]?s+=avg[q[0]][i]*q[3]:no++;return{s,no}};
  // сума майстра в розділі разом із пропущеним за середньою ціною
  const eff=(g)=>{let a=0,no=0;for(const k of g.m)avg[k]?a+=avg[k][1]*ALL.get(k)[3]:no++;return{add:a,no,t:g.s+a}};
  function edit(x){$('#dt').textContent=x?'Змінити ціни':'Ціни майстра';D.showModal();const h=$('#fm');h.replaceWith(Object.assign(document.createElement('div'),{id:'fm'}));form($('#fm'),{init:x||undefined,done:async v=>{try{await S.put({...v,u:x?.u||Date.now()});D.close();draw();say('Збережено: '+v.n+'.')}catch{D.close();say('Не вдалося зберегти.',1)}}})}
  async function add(A){let n=0,u=0;for(const x of A){const old=L.find(y=>y.i===x.i);try{await S.put({...x,u:old?.u||Date.now()+n});old?u++:n++}catch{say('Не вдалося зберегти.',1);return false}}say([n?`Додано: ${n}`:'',u?`Оновлено: ${u}`:''].filter(Boolean).join('. ')+'.');return true}
  const who=x=>`${esc(x.n)}${x.t?`<small>${esc(x.t)}</small>`:''}${x.s?`<small>почне: ${esc(x.s)}</small>`:''}${x.d?`<small>днів: ${esc(x.d)}</small>`:''}`;
  function table(Q,A,sel){ // Q майстри, A показати середню, sel можна обирати
    const C=Q.map(x=>calc(x));
    const best=w=>{if(Q.length<2)return-1;let b=-1,m=1/0;C.forEach((c,j)=>{const g=c.g[w.id];if(g.on){const t=eff(g).t;if(t<m){m=t;b=j}}});return C.filter(c=>c.g[w.id].on).length>1?b:-1};
    const body=(W)=>W.map(w=>{const b=best(w),a=av(w),op=open.has(w.id);
      const cell=(c,j)=>{const g=c.g[w.id];if(!g.on)return'<td>–</td>';const e=eff(g),s=`${n0(g.s)}${g.lump?'<small>одним числом</small>':g.m.length?`<small>без ціни ${rob(g.m.length)}</small>${e.add&&A?`<small>з ними близько ${n0(Math.round(e.t/100)*100)}</small>`:''}`:''}${b===j?'<small class="lo">найдешевше</small>':''}`;
        return sel&&!w.x?`<td><button data-p="${w.id}" data-i="${esc(Q[j].i)}" aria-pressed="${sel[w.id]===Q[j].i}">${s}</button></td>`:`<td>${s}</td>`};
      const ac=!A?'':a.s?(sel&&!w.x?`<td><button data-p="${w.id}" data-i="" aria-pressed="${!sel[w.id]}">${n0(a.s)}${a.no?`<small>без ціни ${rob(a.no)}</small>`:''}</button></td>`:`<td>${n0(a.s)}</td>`):'<td>питай</td>';
      let h=`<tr class="gr"><th scope="row"><button class="x" data-g="${w.id}" aria-expanded="${op}">${esc(w.t)}</button></th>${ac}${C.map(cell).join('')}</tr>`;
      if(op)h+=w.r.map(q=>{const P=Q.map(x=>x.p[q[0]]),V=P.filter(v=>v>0),lo=V.length>1?Math.min(...V):-1;return`<tr class="rw"><th scope="row" style="font-weight:400">${esc(q[1])}<small>${q[3]} ${esc(q[2])}${q[4]?', '+esc(q[4]):''}</small></th>${A?`<td>${avg[q[0]]?`${pr(avg[q[0]][1])}<small>${n0(avg[q[0]][1]*q[3])}</small>`:'питай'}</td>`:''}${P.map((v,j)=>C[j].g[w.id].lump?'<td>–</td>':v==null?'<td>–</td>':v===0?'<td><small>входить</small></td>':`<td class="${v===lo?'lo':''}">${pr(v)}<small>${n0(v*q[3])}</small></td>`).join('')}</tr>`}).join('');
      return h}).join('');
    const M=WK.filter(w=>!w.x&&(A||C.some(c=>c.g[w.id].on))),X=WK.filter(w=>w.x&&C.some(c=>c.g[w.id].on)),as=M.reduce((s,w)=>s+av(w).s,0);
    const tot=C.map(c=>c.all!=null?`<td>${n0(c.all)}<small>одним числом</small></td>`:c.sum?`<td>${n0(c.sum)}${c.miss?`<small>без ціни ${rob(c.miss)}</small>`:''}</td>`:'<td>–</td>').join('');
    return`<div class="sc" tabindex="0" role="region" aria-label="Таблиця цін"><table class="t"><thead><tr><th scope="col">Робота<small>ціна за одиницю і сума за обсяг, грн</small></th>${A?'<th scope="col" class="o">Середня по Львову</th>':''}${Q.map(x=>`<th scope="col" class="o">${who(x)}</th>`).join('')}</tr></thead><tbody>${body(M)}${M.length?`<tr class="to"><th scope="row">Разом за роботу</th>${A?`<td>${n0(as)}</td>`:''}${tot}</tr>`:''}${X.length?body(X).replace('class="gr"','class="gr ex"'):''}${sel&&Q.length?`<tr><th scope="row"></th>${A?'<td></td>':''}${Q.map(x=>`<td>${x.c?`<small style="white-space:normal;text-align:left;margin-bottom:6px">${esc(x.c)}</small>`:''}<div class="ac"><button class="lk" data-e="${esc(x.i)}">Змінити</button><button class="lk" data-d="${esc(x.i)}">${sure===x.i?'Точно?':'Прибрати'}</button></div></td>`).join('')}</tr>`:''}</tbody></table></div>`}
  function draw(){
    const st=$('#st')?.textContent||'',bad=$('#st')?.className||'',keepT=$('#ps')?.value||'',sx=$('#v .sc')?.scrollLeft||0;
    let h='';
    if(inc){const c=calc(inc),old=L.some(x=>x.i===inc.i);h+=`<div class="nw"><h3>Ціни від: ${esc(inc.n)}</h3><p>${[inc.t,c.all!=null?'за все одним числом '+grn(c.all):[c.sum?'за роботу '+grn(c.sum):'',c.extra?'меблі '+grn(c.extra):''].filter(Boolean).join(', '),c.miss&&c.all==null?'без ціни '+rob(c.miss):'',inc.s?'почне: '+inc.s:'',inc.d?'днів: '+inc.d:''].filter(Boolean).map(esc).join(' · ')}</p>${inc.c?`<p>${esc(inc.c)}</p>`:''}<div class="af"><button class="go" id="ia">${old?'Оновити в порівнянні':'Додати в порівняння'}</button><button class="b3" id="ix">Не додавати</button><p role="status" id="st"></p></div></div>`+table([inc],false,null);$('#v').innerHTML=h;bind();return}
    const sel={},W=WK.filter(w=>!w.x);let my=0,rest=0,none=0,gap=0;
    for(const w of W){const B=L.map(x=>({i:x.i,g:calc(x).g[w.id]})).filter(x=>x.g.on).map(x=>({...x,e:eff(x.g)}));const b=pick[w.id]===''?null:B.find(x=>x.i===pick[w.id])||B.sort((x,y)=>x.e.t-y.e.t)[0]; // '' означає «середня», інакше обраний або найдешевший
     
      if(b){sel[w.id]=b.i;my+=b.g.s;rest+=b.e.add;gap+=b.e.no;none+=b.g.m.length}else{const a=av(w);rest+=a.s;gap+=a.no}}
    const T=my+rest;
    h+=`<div class="big"><div><span>${my?'Монтаж разом':'Монтаж за середніми цінами'}</span><strong>${grn(T)}</strong><span>${nf.format(Math.round(T/AREA))} грн за м² квартири</span></div><p>${my?`Майстри, яких обрано в таблиці: ${grn(my)}. ${rest?`Де ціни ще немає, взято середню по Львову: ${grn(rest)}.`:''}`:'Цін від майстрів ще немає, тому всюди взято середню по Львову.'} ${gap?`Ще ${rob(gap)} без жодної ціни, у суму не ${pl(gap,'входить','входять','входять')}.`:''} Матеріали й меблі окремо.</p></div>`;
    const all=L.map(x=>[x,x.p.x0]).filter(x=>x[1]!=null);if(all.length)h+=`<p style="margin-top:14px">${all.map(([x,v])=>`<b>${esc(x.n)}</b> бере за все одним числом ${grn(v)}, це на ${grn(Math.abs(v-T))} ${v>T?'більше':'менше'}.`).join(' ')}</p>`;
    h+=`<ol class="hw"><li><p>Надішли майстру посилання на форму. Обсяги там уже є, він впише лише ціни.</p><button class="go" id="cf">Скопіювати посилання</button></li><li><p>Він надішле повідомлення з цінами. ${inClaude?'Встав його сюди.':'Відкрий посилання з нього або встав повідомлення сюди.'}</p><div class="pa"><textarea id="ps" rows="1" aria-label="Повідомлення майстра" placeholder="Повідомлення"></textarea><button class="b3" id="pa">Додати</button></div></li><li><p>Назвав ціни по телефону чи на місці? Впиши їх сам.</p><button class="b3" id="mn">Вписати ціни</button></li></ol><div class="af"><p role="status" id="st" class="${bad}">${esc(st)}</p>${L.length?`${inClaude?'':'<span class="d">Список лежить лише в цьому браузері.</span>'}<button class="lk" id="ca">Скопіювати всі кошториси</button>`:''}</div>`;
    h+=err?`<p class="er">${esc(err)}</p>`:load?'<p class="d">Відкриваю список…</p>':'';
    if(L.length)h+=table(L,true,sel)+'<p class="d" style="margin-top:12px">Натисни на суму, щоб обрати цього майстра для розділу. Поки не обрав, береться найдешевший. Натисни на назву розділу, щоб побачити кожну роботу. «Питай»: середньої ціни на сайтах немає.</p>';
    else if(!load&&!err)h+='<p class="d">Коли додаси першого майстра, тут з\'явиться таблиця: його ціни поруч із середніми по Львову.</p>';
    $('#v').innerHTML=h;$('#ps').value=keepT;const s=$('#v .sc');if(s)s.scrollLeft=sx;bind()}
  function bind(){
    const on=(s,f)=>r.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
    on('[data-g]',b=>{const k=b.dataset.g;open.has(k)?open.delete(k):open.add(k);draw();r.querySelector(`[data-g="${k}"]`)?.focus()});
    on('[data-p]',b=>{pick[b.dataset.p]=b.dataset.i;LS.set('kv43c',pick);draw();r.querySelector(`[data-p="${b.dataset.p}"][data-i="${b.dataset.i}"]`)?.focus()});
    on('[data-e]',b=>edit(L.find(x=>x.i===b.dataset.e)));
    on('[data-d]',async b=>{const i=b.dataset.d;if(sure!==i){sure=i;draw();setTimeout(()=>{if(sure===i){sure=null;draw()}},4000);return}sure=null;try{await S.del(i);draw();say('Прибрано.')}catch{say('Не вдалося прибрати.',1)}});
    on('#cf',async()=>{const u=base()+'maistram.html#tsiny';say(await copy(u)?'Посилання скопійовано. Надішли його майстру.':'Посилання для майстра: '+u)});
    on('#pa',async()=>{const A=read($('#ps').value);if(!A.length){say('Не бачу тут цін. Скопіюй усе повідомлення майстра разом із посиланням.',1);return}$('#ps').value='';await add(A)});
    on('#mn',()=>edit(null));
    on('#ca',async()=>{const t=L.map(x=>x.n+': '+link(x)).join('\n\n');say(await copy(t)?'Скопійовано. Встав це в поле на іншому пристрої, і там буде той самий список.':'Скопіювати не вийшло.')});
    on('#ia',async()=>{const x=inc;inc=null;o.clear?.();if(!await add([x])){inc=x;return}open.clear();draw();say('Додано: '+x.n+'.')});on('#ix',()=>{inc=null;open.clear();o.clear?.();draw()})}
  draw();
  store((A,e)=>{load=false;err=e||'';if(A)L=A;if(!D.open)draw()}).then(s=>{S=s});
  D.onclose=()=>draw();
  const incoming=x=>{inc=x;open.clear();const c=calc(x);WK.forEach(w=>c.g[w.id].on&&!c.g[w.id].lump&&open.add(w.id));draw()};if(o.inc)incoming(o.inc);
  return{incoming}}
