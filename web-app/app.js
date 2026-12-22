const $=i=>document.getElementById(i),inr=n=>"Rs "+Math.round(n),FEE=48,CP=15;
const M=[["Roll Junction","Paneer roll",110,1,"spicy roll",4.3],["Roll Junction","Egg roll",95,0,"roll",4.2],["Roll Junction","Chicken roll",130,0,"spicy roll",4.4],["Biryani Bowl","Veg biryani",150,1,"spicy rice",4.1],["Biryani Bowl","Chicken biryani",190,0,"spicy rice",4.5],["Biryani Bowl","Raita",30,1,"side",4],["Snack Shack","Masala maggi",60,1,"spicy snack",4.2],["Snack Shack","Fries",70,1,"snack side",4.1],["Snack Shack","Cutting chai",20,1,"chai side",4.6],["Tiffin Tales","Idli plate",70,1,"south",4.4],["Tiffin Tales","Masala dosa",100,1,"south spicy",4.5],["Tiffin Tales","Filter coffee",30,1,"coffee side",4.5]];
const D=new Date().getDay(),TI=(D+6)%7,DN=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const S={cap:1200,days:[120,0,210,90,0,0,0],hist:[],pool:[{n:"You",it:null},{n:"Meera",it:["Veg biryani",150]},{n:"Karan",it:["Egg roll",95]},{n:"Isha",it:["Masala dosa",100]}],saved:0,locked:false};
try{const r=localStorage.getItem("pw");if(r)Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem("pw",JSON.stringify(S))}catch(e){}};
const log=m=>{$("log").textContent+="[SIMULATED] "+m+"\n"};log("ready, sample menus only");
const spent=()=>S.days.reduce((a,b)=>a+b,0);
const TABS=[["plan","Agent"],["week","Week"],["pool","Pool"],["biz","Business case"],["mcp","MCP"]];
$("nav").innerHTML=TABS.map((t,i)=>`<button role="tab" data-t="${t[0]}" aria-selected="${i==0}">${t[1]}</button>`).join("");
$("nav").onclick=e=>{const b=e.target.closest("button");if(!b)return;TABS.forEach(t=>$("t-"+t[0]).hidden=t[0]!==b.dataset.t);$("nav").querySelectorAll("button").forEach(x=>x.setAttribute("aria-selected",x===b));if(b.dataset.t=="biz")biz()};
function wk(){const sp=spent(),l=S.cap-sp,left=Math.max(1,7-TI);
 $("pb").style.width=Math.min(100,sp/S.cap*100)+"%";$("wl").textContent=inr(l)+" left of "+inr(S.cap);$("wl").className=l<S.cap*.2?"warn":"good";
 $("hs").innerHTML=S.hist.length?S.hist.map(h=>`<div class="row"><span>${h[0]}</span><span>${inr(h[1])}</span></div>`).join(""):'<p class="mu">No orders placed this session.</p>';
 $("k1").textContent=inr(sp);$("k2").textContent=inr(l);$("k3").textContent=inr(Math.max(0,l)/left);$("k4").textContent=inr(S.saved);
 const mx=Math.max(100,...S.days,S.cap/7);let s="";S.days.forEach((v,i)=>{const h=v/mx*120;s+=`<rect x="${20+i*56}" y="${140-h}" width="36" height="${h}" rx="5" fill="${i==TI?"#fc8019":"#fdc999"}"/><text x="${38+i*56}" y="158" text-anchor="middle">${DN[i]}</text><text x="${38+i*56}" y="${134-h}" text-anchor="middle">${v||""}</text>`});
 const ly=140-S.cap/7/mx*120;s+=`<line x1="10" x2="410" y1="${ly}" y2="${ly}" stroke="#b42318" stroke-dasharray="4"/><text x="410" y="${ly-4}" text-anchor="end">daily share of cap</text>`;$("ch").innerHTML=s;save()}
$("sc").onclick=()=>{const v=+$("cap").value;if(!(v>=200&&v<=5000)){$("cm").textContent="Cap must be Rs 200 to Rs 5000.";return}$("cm").textContent="";S.cap=v;wk()};
let R=[];
$("go").onclick=()=>{const t=$("q").value.toLowerCase(),m=t.match(/(\d{2,4})/);
 if(!m){$("out").innerHTML='<p class="warn" role="alert">Please include a budget, like "Rs 150".</p>';return}
 const b=+m[1],nv=/non.?veg/.test(t),veg=!nv&&/veg/.test(t),fee=$("pl").checked?FEE/4:FEE,cp=$("cp").checked?CP:0,w=t.split(/\W+/);
 $("out").innerHTML='<p class="mu"><span class="sp"></span> Agent is searching and pricing...</p>';log('search_restaurants("'+t+'")');
 setTimeout(()=>{log("get_restaurant_menu x4");const c=[];
 M.forEach((a,i)=>{c.push([a]);M.forEach((x,j)=>{if(i!=j&&a[0]==x[0]&&/side/.test(x[4])&&!/side/.test(a[4])&&a[2]+x[2]<=b)c.push([a,x])})});
 R=c.filter(x=>x.every(i=>!veg||i[3])).filter(x=>x.every(i=>!nv||!i[3]||/side/.test(i[4]))).map(x=>{const f=x.reduce((a,i)=>a+i[2],0),tot=Math.max(0,f+fee-cp),sc=x.reduce((a,i)=>a+i[5]+(w.some(k=>k.length>3&&i[4].includes(k))?1:0),0)/x.length+f/b*2;return{x,f,tot,sc}}).filter(r=>r.tot<=b).sort((a,b)=>b.sc-a.sc).slice(0,3);
 if(!R.length){$("out").innerHTML=`<p class="warn" role="alert">Nothing fits Rs ${b} once delivery is added. Try a higher budget, pool delivery or the coupon.</p>`;log("no match");return}
 $("out").innerHTML=R.map((r,k)=>{const over=spent()+r.tot>S.cap,pct=Math.round(r.tot/b*100);return `<div class="row"><span><b>${r.x.map(i=>i[1]).join(" + ")}</b><br><span class="mu">${r.x[0][0]} - food ${inr(r.f)} + delivery ${inr(fee)}${cp?" - coupon "+inr(cp):""} = <b>${inr(r.tot)}</b> (${pct}% of budget)</span>${over?'<br><span class="warn">Would exceed your weekly cap</span>':""}</span><span><button data-k="${k}" data-a="o" ${over?"disabled":""}>Order</button> <button data-k="${k}" data-a="p">To pool</button></span></div>`}).join("");
 $("out").insertAdjacentHTML("beforeend",'<p class="mu">Orders are simulated. No real order is placed.</p>')},700)};
$("out").onclick=e=>{const b=e.target.closest("button");if(!b)return;const r=R[+b.dataset.k],n=r.x.map(i=>i[1]).join(" + "),fee=$("pl").checked?FEE/4:FEE;
 if(b.dataset.a=="p"){S.pool[0].it=[n,r.f];S.locked=false;pool();log("get_food_cart -> pool item "+n);b.textContent="Added";b.disabled=true;return}
 b.disabled=true;log("get_food_cart -> "+n);log("apply_food_coupon -> sample");log("place_food_order -> NOT SENT, simulation only");
 S.days[TI]+=Math.round(r.tot);S.hist.push([n,r.tot]);if($("pl").checked)S.saved+=FEE*.75;wk();$("out").insertAdjacentHTML("beforeend",`<p class="good" role="status">Simulated order logged: ${n}, ${inr(r.tot)}.</p>`)};
function pool(){const m=S.pool.filter(p=>p.it),fee=m.length?FEE/m.length:0,tot=m.reduce((a,p)=>a+p.it[1]+fee,0);
 $("pm").innerHTML=S.pool.map(p=>`<div class="row"><span><b>${p.n}</b> <span class="mu">${p.it?p.it[0]:"has not picked yet"}</span></span><span>${p.it?inr(p.it[1]+fee):"-"}</span></div>`).join("");
 $("pt").textContent=inr(tot)+" for "+m.length+" ("+inr(fee)+" delivery each)";$("lk").disabled=!S.pool[0].it||S.locked;save()}
$("lk").onclick=()=>{S.locked=true;$("lk").disabled=true;$("pr").innerHTML='<span class="sp"></span> Locking...';log("place_food_order -> NOT SENT (pool simulation)");
 setTimeout(()=>{const m=S.pool.filter(p=>p.it).length,f=FEE/m;S.days[TI]+=Math.round(S.pool[0].it[1]+f);S.hist.push(["Pool: "+S.pool[0].it[0],S.pool[0].it[1]+f]);S.saved+=FEE-f;$("pr").className="good";$("pr").textContent="Pool locked (simulation). One rider, one gate. Your share logged to the week.";wk();pool()},800)};
$("rp").onclick=()=>{S.pool[0].it=null;S.locked=false;$("pr").textContent="";pool()};
$("dn").onclick=()=>{$("dno").innerHTML='<p class="mu"><span class="sp"></span> Checking table slots...</p>';log("Dineout search (simulated)");
 setTimeout(()=>{$("dno").innerHTML='<p>Sample: Tiffin Tales, Wed 4:30 PM off-peak, table for 6 <span class="tag">SIMULATED</span></p><p class="mu">Real slots would come from the Dineout MCP server.</p>'},700)};
const P=[["Students on campus",2000,500,10000,100,""],["Activation %",20,5,60,1,"%"],["Orders / active / month",4,1,10,1,""],["Uplift (orders)",1,0,3,.5,""],["Pooled share %",30,0,80,5,"%"],["Basket (Rs)",200,100,400,10,""],["Commission %",20,10,30,1,"%"],["Delivery saved / pooled order",41,0,80,1,""],["Pilot cost / month (Rs)",75000,20000,200000,5000,""]];
const V=P.map(p=>p[1]);
$("sl").innerHTML=P.map((p,i)=>`<div class="sl"><label for="s${i}">${p[0]}</label><input id="s${i}" type="range" min="${p[2]}" max="${p[3]}" step="${p[4]}" value="${p[1]}"><b id="v${i}"></b></div>`).join("");
$("sl").oninput=e=>{const i=+e.target.id.slice(1);V[i]=+e.target.value;biz()};
function biz(){const [st,ac,o,u,pp,bk,cm,ds,co]=V,act=st*ac/100,inc=act*u*bk*cm/100,del=act*(o+u)*pp/100*ds,tot=inc+del,per=tot/act,be=per>0?co/per:Infinity;
 P.forEach((p,i)=>$("v"+i).textContent=V[i]+p[5]);
 $("bk").innerHTML=`<div>Active students<b>${Math.round(act)}</b></div><div>Extra commission<b>${inr(inc)}</b></div><div>Delivery saved<b>${inr(del)}</b></div><div>Value / month<b>${inr(tot)}</b></div><div>Per active student<b>${inr(per)}</b></div><div>Break-even actives<b>${isFinite(be)?Math.round(be):"n/a"}</b></div>`;
 $("bv").className=tot>=co?"good":"warn";$("bv").textContent=tot>=co?"Pilot covers its own cost in this scenario.":"Pilot does not cover its cost yet: it is a learning investment unless activation or uplift is higher.";}
wk();pool();biz();