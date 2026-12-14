const CATS={'Furniture & Decor':'🏛️','Art & Paintings':'🖼️','Jewelry & Timepieces':'💎','Rare Books & Manuscripts':'📚'};
const ERAS=['Medieval','Renaissance','Victorian','Art Deco','Mid-Century'];
const REGS=['Europe','Asia','Americas','Middle East'];
const CONDS=['Mint','Excellent','Good','Fair'];
const base=[
['Victorian Mahogany Writing Desk','Furniture & Decor','Victorian','Europe',1800,'Excellent',1865,'Commissioned for a London solicitor; later held in a Yorkshire country house.',30,'🪑'],
['Art Deco Brass Mirror','Furniture & Decor','Art Deco','Europe',650,'Good',1928,'Purchased from a Paris estate sale in 1974.',12,'🪞'],
['Edwardian Crystal Chandelier','Furniture & Decor','Victorian','Europe',2400,'Mint',1902,'Removed from a Brighton hotel during its 1960s restoration.',48,'💡'],
['Oil Landscape, Dutch School','Art & Paintings','Renaissance','Europe',5200,'Good',1640,'Recorded in a 1790 Amsterdam inventory; relined in 1920.',20,'🖼️'],
['Vintage Travel Poster, Orient Express','Art & Paintings','Art Deco','Europe',420,'Excellent',1931,'Original lithograph, acquired from a railway archive.',8,'🚂'],
['Miniature Portrait on Ivory','Art & Paintings','Victorian','Americas',980,'Fair',1840,'Family portrait passed down in a Boston family.',36,'🎨'],
['Gold Hunter Pocket Watch','Jewelry & Timepieces','Victorian','Europe',3100,'Excellent',1888,'Swiss movement; gifted to a railway engineer in 1891.',16,'⏱️'],
['Mughal Emerald Ring','Jewelry & Timepieces','Renaissance','Asia',7800,'Good',1650,'Documented in a Jaipur court register.',60,'💍'],
['Mantel Clock, French Ormolu','Jewelry & Timepieces','Victorian','Europe',1250,'Good',1870,'Retailer\'s mark on the dial; serviced in 2008.',26,'🕰️'],
['First Edition, Natural History','Rare Books & Manuscripts','Victorian','Europe',2900,'Good',1859,'Inscribed copy from a Cambridge library sale.',40,'📕'],
['Illuminated Psalter Leaf','Rare Books & Manuscripts','Medieval','Europe',6400,'Fair',1320,'Single vellum leaf; once part of a bound psalter, separated in 1910.',72,'📜'],
['Ottoman Trade Map','Rare Books & Manuscripts','Renaissance','Middle East',1500,'Fair',1590,'Hand-coloured chart of Mediterranean routes.',22,'🗺️']
].map((a,i)=>({id:i+1,n:a[0],cat:a[1],era:a[2],reg:a[3],p:a[4],cond:a[5],yr:a[6],prov:a[7],h:a[8],ic:a[9],end:0}));
const T0=Date.now();base.forEach(i=>i.end=T0+i.h*36e5);
let S={user:null,users:[],bids:{},watch:[],mine:[],theme:null};
try{const r=localStorage.getItem('aa');if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem('aa',JSON.stringify(S))}catch(e){}};
const items=()=>base.concat(S.mine);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const topBid=i=>(S.bids[i.id]||[]).slice(-1)[0];
const cur=i=>topBid(i)?topBid(i).a:i.p;
const left=i=>{let d=i.end-Date.now();if(d<=0)return'Ended';let h=Math.floor(d/36e5),m=Math.floor(d%36e5/6e4);return h>=24?Math.floor(h/24)+'d '+h%24+'h':h+'h '+m+'m'};
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2600)};
let F={q:'',cat:'',era:'',reg:'',cond:'',max:10000};

function applyTheme(){const r=document.documentElement;if(S.theme)r.dataset.theme=S.theme;else delete r.dataset.theme;const d=S.theme?S.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;$('#th').textContent=d?'☀️':'🌙'}
$('#th').onclick=()=>{const d=S.theme?S.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;S.theme=d?'light':'dark';save();applyTheme()};
$('#ddc').innerHTML=Object.keys(CATS).map(c=>`<a href="#list" data-c="${esc(c)}">${CATS[c]} ${esc(c)}</a>`).join('');
$('#ddc').onclick=e=>{const c=e.target.dataset.c;if(c)F.cat=c};

function card(i){const w=S.watch.includes(i.id);return`<div class="card"><a href="#item-${i.id}" style="text-decoration:none"><div class="img">${i.ic}</div></a><div class="b"><h3>${esc(i.n)}</h3><span class="tag">${i.era}</span><span class="tag">${i.reg}</span><span class="tag">${i.cond}</span><div class="pr">${usd(cur(i))}</div><div class="mut">${left(i)}</div><p style="margin:.5rem 0 0"><a class="btn" href="#item-${i.id}">View &amp; bid</a> <button class="btn o" data-w="${i.id}">${w?'★ Watching':'☆ Watch'}</button></p></div></div>`}

const P={
home(){const L=items().slice().sort((a,b)=>a.end-b.end).slice(0,4);const cp=base[7];
return`<section class="hero"><h1>Own a piece of history.</h1><p>Bid on verified antiques, rare manuscripts and heirloom jewellery, each with documented provenance and an authenticity report.</p><a class="btn g" href="#list">Browse antiques</a> <a class="btn o" style="color:var(--cream);border-color:var(--gold)" href="#valuation">Get a valuation</a></section>
<h2>Curator's pick</h2><div class="box big two"><div class="img">${cp.ic}</div><div><h3 style="font-size:1.8rem">${cp.n}</h3><p>${cp.prov}</p><div class="pr">${usd(cur(cp))}</div><p class="mut">Ends in ${left(cp)}</p><a class="btn" href="#item-${cp.id}">View lot</a></div></div>
<h2>Ending soon</h2><div class="grid">${L.map(card).join('')}</div>
<h2 style="margin-top:2rem">Categories</h2><div class="grid">${Object.keys(CATS).map(c=>`<a class="card b" href="#list" data-c="${esc(c)}" style="text-decoration:none"><div style="font-size:2.4rem">${CATS[c]}</div><h3>${esc(c)}</h3><span class="mut">${items().filter(i=>i.cat===c).length} lots</span></a>`).join('')}</div>`},
list(){const o=(a,v)=>a.map(x=>`<option ${v===x?'selected':''}>${x}</option>`).join('');
const R=items().filter(i=>(!F.q||i.n.toLowerCase().includes(F.q.toLowerCase()))&&(!F.cat||i.cat===F.cat)&&(!F.era||i.era===F.era)&&(!F.reg||i.reg===F.reg)&&(!F.cond||i.cond===F.cond)&&cur(i)<=F.max);
return`<h2>Antique listing</h2><div class="bar"><input id="fq" placeholder="Search antiques" value="${esc(F.q)}"><select data-f="cat"><option value="">All categories</option>${o(Object.keys(CATS),F.cat)}</select><select data-f="era"><option value="">All eras</option>${o(ERAS,F.era)}</select><select data-f="reg"><option value="">All regions</option>${o(REGS,F.reg)}</select><select data-f="cond"><option value="">Any condition</option>${o(CONDS,F.cond)}</select><label style="margin:0;display:flex;gap:.4rem;align-items:center">Up to ${usd(F.max)}<input type="range" data-f="max" min="500" max="10000" step="500" value="${F.max}"></label><button class="btn o" id="rs">Reset</button></div>
${R.length?`<div class="grid">${R.map(card).join('')}</div>`:'<p>No antiques match these filters. Widen the price or clear a filter.</p>'}`},
item(id){const i=items().find(x=>x.id==id);if(!i)return'<p>Lot not found. <a href="#list">Back to listing</a></p>';
const bs=(S.bids[i.id]||[]).slice().reverse(),min=Math.ceil(cur(i)*1.05),age=2026-i.yr;
return`<p><a href="#list">← All antiques</a></p><div class="two"><div class="big"><div class="img">${i.ic}</div></div><div><h1 style="font-size:2.4rem">${esc(i.n)}</h1><span class="tag">${i.cat}</span><span class="tag">${i.era}</span><span class="tag">${i.reg}</span><span class="tag">${i.cond}</span>
<div class="box" style="margin-top:1rem"><div class="mut">Current bid${topBid(i)?' by '+esc(topBid(i).u):' (starting price)'}</div><div class="pr" style="font-size:2rem">${usd(cur(i))}</div><div class="mut">Time left: <b>${left(i)}</b></div>
${left(i)==='Ended'?`<p class="bad">Auction closed${topBid(i)?'. Won by '+esc(topBid(i).u):''}.</p>`:`<label>Your bid (min ${usd(min)})</label><input id="bid" type="number" value="${min}" min="${min}"> <button class="btn g" data-bid="${i.id}">Place bid</button>`} <button class="btn o" data-w="${i.id}">${S.watch.includes(i.id)?'★ Watching':'☆ Watch'}</button></div></div></div>
<div class="two" style="margin-top:1.5rem"><div class="box"><h3>History &amp; provenance</h3><p>${esc(i.prov)}</p><table><tr><td>Estimated age</td><td>${age} years (c. ${i.yr})</td></tr><tr><td>Origin</td><td>${i.reg}</td></tr><tr><td>Condition report</td><td>${i.cond}: ${{Mint:'no visible wear',Excellent:'minor age wear only',Good:'light restoration, stable',Fair:'visible wear, conservation advised'}[i.cond]}</td></tr></table><p><a href="#verify-${i.id}">View authenticity report</a> · <a href="#valuation">Request valuation</a></p></div>
<div class="box"><h3>Bid history</h3>${bs.length?`<table>${bs.map(b=>`<tr><td>${esc(b.u)}</td><td>${usd(b.a)}</td><td class="mut">${new Date(b.t).toLocaleTimeString()}</td></tr>`).join('')}</table>`:'<p class="mut">No bids yet. Be the first.</p>'}</div></div>`},
valuation(){return`<h2>Expert valuation</h2><div class="two"><div class="box"><p class="mut">Describe an antique and our simulated panel will return an estimate range.</p><label>Category</label><select id="vc">${Object.keys(CATS).map(c=>`<option>${c}</option>`).join('')}</select><label>Era</label><select id="ve">${ERAS.map(c=>`<option>${c}</option>`).join('')}</select><label>Condition</label><select id="vd">${CONDS.map(c=>`<option>${c}</option>`).join('')}</select><label>Notes</label><textarea id="vn" rows="3" style="width:100%"></textarea><p><button class="btn" id="vg">Get valuation</button></p></div><div class="box" id="vr"><p class="mut">Your estimate will appear here.</p></div></div>`},
verify(id){const i=id&&items().find(x=>x.id==id);const opts=items().map(x=>`<option value="${x.id}" ${i&&i.id===x.id?'selected':''}>${esc(x.n)}</option>`).join('');
return`<h2>Authenticity verification</h2><div class="box"><label>Choose a lot</label><select id="vs">${opts}</select></div>${i?cert(i):'<p class="mut">Pick a lot to see its certificate.</p>'}`},
collector(){if(!S.user)return gate();const mine=items().filter(i=>(S.bids[i.id]||[]).some(b=>b.u===S.user.name)),won=mine.filter(i=>left(i)==='Ended'&&topBid(i).u===S.user.name),wl=items().filter(i=>S.watch.includes(i.id));
const rows=a=>a.length?a.map(card).join(''):'<p class="mut">Nothing here yet.</p>';
return`<h2>Collector dashboard</h2><p>Welcome, ${esc(S.user.name)}.</p><h3>Watchlist</h3><div class="grid">${rows(wl)}</div><h3 style="margin-top:1.5rem">Bidding history</h3>${mine.length?`<div class="wrap"><table><tr><th>Item</th><th>Your top bid</th><th>Current</th></tr>${mine.map(i=>`<tr><td><a href="#item-${i.id}">${esc(i.n)}</a></td><td>${usd(Math.max(...S.bids[i.id].filter(b=>b.u===S.user.name).map(b=>b.a)))}</td><td>${usd(cur(i))}</td></tr>`).join('')}</table></div>`:'<p class="mut">You haven\'t bid yet.</p>'}<h3 style="margin-top:1.5rem">Won items</h3><div class="grid">${rows(won)}</div>`},
seller(){if(!S.user)return gate();
return`<h2>Seller dashboard</h2><div class="two"><div class="box"><h3>List an antique</h3><label>Name</label><input id="sn" style="width:100%"><label>Category</label><select id="sc">${Object.keys(CATS).map(c=>`<option>${c}</option>`).join('')}</select><label>Era</label><select id="se">${ERAS.map(c=>`<option>${c}</option>`).join('')}</select><label>Region</label><select id="sr">${REGS.map(c=>`<option>${c}</option>`).join('')}</select><label>Condition</label><select id="sd">${CONDS.map(c=>`<option>${c}</option>`).join('')}</select><label>Approx. year made</label><input id="sy" type="number" value="1900"><label>Starting price ($)</label><input id="sp" type="number" value="500"><label>Provenance</label><textarea id="sv" rows="2" style="width:100%"></textarea><p><button class="btn" id="sb">List item</button></p></div>
<div class="box"><h3>Your inventory &amp; sales</h3>${S.mine.length?`<div class="wrap"><table><tr><th>Item</th><th>Current</th><th>Bids</th></tr>${S.mine.map(i=>`<tr><td><a href="#item-${i.id}">${esc(i.n)}</a></td><td>${usd(cur(i))}</td><td>${(S.bids[i.id]||[]).length}</td></tr>`).join('')}</table></div>`:'<p class="mut">No listings yet. Add your first antique.</p>'}</div></div>`},
about(){return`<h2>About us</h2><div class="two"><div class="box"><h3>Our history</h3><p>Founded by a family of restorers and book dealers, AntiqueAuction brings the salesroom online without losing its patience: every lot is researched, photographed and documented before it is offered.</p></div><div class="box"><h3>Our mission</h3><p>Connect collectors, historians and enthusiasts with objects that have a story, and keep that story attached to the object for its next owner.</p></div></div><h3>Our experts</h3><div class="grid">${[['Dr. Helena Marsh','Furniture & decorative arts'],['Arjun Rao','Jewellery & timepieces'],['Prof. Ilse Brandt','Manuscripts & maps'],['Mei Tanaka','Paintings & prints']].map(e=>`<div class="card b"><div style="font-size:2rem">🧐</div><h3>${e[0]}</h3><span class="mut">${e[1]}</span></div>`).join('')}</div>`},
login(){if(S.user)return`<div class="box" style="max-width:420px"><h2>Signed in</h2><p>You are signed in as <b>${esc(S.user.name)}</b>.</p><button class="btn" id="lo">Log out</button></div>`;
return`<div class="box" style="max-width:420px"><h2 id="lt">Log in</h2><div id="rn" style="display:none"><label>Name</label><input id="un" style="width:100%"></div><label>Email</label><input id="ue" type="email" style="width:100%"><label>Password</label><input id="up" type="password" style="width:100%"><p><button class="btn" id="ls">Log in</button> <button class="btn o" id="lm">Create account instead</button></p><p class="mut">Demo only: accounts are saved in this browser, not on a server.</p></div>`}};
function gate(){return`<div class="box"><h3>Log in to continue</h3><p>This dashboard needs an account.</p><a class="btn" href="#login">Log in or register</a></div>`}
function cert(i){const sn='AA-'+String(i.id).padStart(3,'0')+'-'+(i.yr*7%9973);return`<div class="cert"><h2>Certificate of authenticity</h2><p><b>${esc(i.n)}</b></p><p>Serial ${sn} · c. ${i.yr} · ${i.reg}</p><table style="max-width:420px;margin:auto"><tr><td>Material and construction</td><td class="ok">Consistent with period</td></tr><tr><td>Provenance records</td><td class="ok">Reviewed</td></tr><tr><td>Restoration check</td><td class="${i.cond==='Fair'?'bad':'ok'}">${i.cond==='Fair'?'Conservation noted':'No major work found'}</td></tr></table><p class="mut">Simulated report for demonstration.</p></div>`}

function render(){const h=location.hash.slice(1)||'home',[p,a]=h.split('-');const f=P[p]||P.home;$('#app').innerHTML=f(a);$('#lg').textContent=S.user?'Account ('+S.user.name+')':'Log in';window.scrollTo(0,0)}
addEventListener('hashchange',render);
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;
if(t.dataset.c)F.cat=t.dataset.c;
if(t.dataset.w){const id=+t.dataset.w;S.watch=S.watch.includes(id)?S.watch.filter(x=>x!==id):S.watch.concat(id);save();render()}
if(t.dataset.bid){if(!S.user){toast('Log in to place a bid');location.hash='login';return}const i=items().find(x=>x.id==t.dataset.bid),a=+$('#bid').value,min=Math.ceil(cur(i)*1.05);if(!(a>=min)){toast('Bid at least '+usd(min));return}(S.bids[i.id]=S.bids[i.id]||[]).push({u:S.user.name,a,t:Date.now()});save();render();toast('Bid placed: '+usd(a))}
switch(t.id){case'rs':F={q:'',cat:'',era:'',reg:'',cond:'',max:10000};render();break;
case'vg':{const c=$('#vc').value,e=$('#ve').value,d=$('#vd').value;const m=items().filter(i=>i.cat===c);const avg=m.reduce((s,i)=>s+i.p,0)/m.length;const k=(1+ERAS.indexOf(e)*-.05+(ERAS.length-1-ERAS.indexOf(e))*.04)*{Mint:1.3,Excellent:1.1,Good:.9,Fair:.65}[d];const lo=avg*k*.85,hi=avg*k*1.2;$('#vr').innerHTML=`<h3>Estimate</h3><div class="pr" style="font-size:2rem">${usd(lo)} to ${usd(hi)}</div><p>Based on recent comparable ${esc(c)} lots from the ${e} era in ${d.toLowerCase()} condition.</p><p class="mut">Panel opinion: ${hi/lo>1.5?'wide range; seek an in-person appraisal.':'confident range.'} Simulated.</p>`;break}
case'sb':{const n=$('#sn').value.trim();if(!n){toast('Enter a name for the item');return}const id=100+S.mine.length+1;S.mine.push({id,n,cat:$('#sc').value,era:$('#se').value,reg:$('#sr').value,p:+$('#sp').value||100,cond:$('#sd').value,yr:+$('#sy').value||1900,prov:$('#sv').value||'Seller-provided; pending review.',end:Date.now()+72*36e5,ic:CATS[$('#sc').value]});save();render();toast('Item listed');break}
case'lm':{const r=$('#rn').style.display==='none';$('#rn').style.display=r?'block':'none';$('#lt').textContent=r?'Create account':'Log in';$('#ls').textContent=r?'Register':'Log in';$('#lm').textContent=r?'I have an account':'Create account instead';break}
case'ls':{const reg=$('#rn').style.display!=='none',em=$('#ue').value.trim(),pw=$('#up').value;if(!em||!pw){toast('Enter email and password');return}
if(reg){const nm=$('#un').value.trim();if(!nm){toast('Enter your name');return}if(S.users.some(u=>u.em===em)){toast('That email is already registered');return}const u={nm,em,pw};S.users.push(u);S.user={name:nm,em}}
else{const u=S.users.find(u=>u.em===em&&u.pw===pw);if(!u){toast('Email or password is incorrect');return}S.user={name:u.nm,em}}save();location.hash='collector';render();break}
case'lo':S.user=null;save();render();break}});
document.addEventListener('input',e=>{if(e.target.id==='fq'){F.q=e.target.value;const p=e.target.selectionStart;render();const q=$('#fq');q.focus();q.setSelectionRange(p,p)}});
document.addEventListener('change',e=>{if(e.target.dataset.f){F[e.target.dataset.f]=e.target.dataset.f==='max'?+e.target.value:e.target.value;render()}
if(e.target.id==='vs'){location.hash='verify-'+e.target.value}});
applyTheme();render();setInterval(()=>{if(/^#item/.test(location.hash)&&!document.activeElement.matches('input'))render()},60000);
