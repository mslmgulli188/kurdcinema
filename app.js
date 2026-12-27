fetch("data.json?"+Date.now()).then(r=>r.ok?r.json():null).then(x=>{
if(!x)return;
const e=s=>String(s).replace(/[<>&"]/g,""),q=s=>document.querySelector(s);
const when=d=>new Date(d).toLocaleString("en-GB",{timeZone:"Asia/Baghdad",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
M.splice(0,M.length,...x.next.map(m=>({t:e(m.home+" × "+m.away),d:m.date,s:when(m.date)})));tick();
const res=x.results.map(m=>`<div class="c r"><span>${e(m.home)} — ${e(m.away)}</span><b dir="ltr">${+m.hg} - ${+m.ag}</b></div>`).join("");
q("#matches").innerHTML=`<h3 class="y">یاریێن داهاتی</h3>${M.map(m=>`<div class="c"><b>${m.t}</b><br>${m.s}</div>`).join("")}<h3 class="y">ئەنجام</h3>${res}`;
q(".tick span").textContent=x.results.map(m=>`${m.home} ${m.hg}-${m.ag} ${m.away}`).join(" ⚽ ");
q("#tb").innerHTML=x.table.map(t=>`<tr class="${t.me?"me":""}"><td>${+t.rank}</td><td>${e(t.name)}</td><td>${+t.p}</td><td dir="ltr">${+t.gd}</td><td>${+t.pts}</td></tr>`).join("");
const me=x.table.find(t=>t.me);
if(me)q(".st").innerHTML=[[me.rank,"ڕێز"],[me.pts,"خال"],[me.p,"یاری"],[me.w,"بردن"],[me.d,"یەکسان"],[me.l,"دۆڕان"],[me.gf,"گۆلێن کری"],[me.ga,"گۆلێن خواری"],[me.gd,"جوداهی"]].map(([v,l])=>`<div><b dir="ltr">${+v}</b>${l}</div>`).join("");
if(x.lineup.length){q("#pitch").innerHTML=`<div class="ln" style="flex-wrap:wrap">${x.lineup.map(p=>`<div class="pl" style="flex:0 0 25%"><b>${+p.n}</b>${e(p.name)}</div>`).join("")}</div>`;
document.querySelectorAll("#squad .sub").forEach(s=>s.remove());
q("#pitch").nextElementSibling.insertAdjacentHTML("afterend",x.subs.map(p=>`<div class="sub"><b>${+p.n}</b>${e(p.name)}</div>`).join(""));
q("#squad p").textContent=x.lineupMatch}
}).catch(()=>{});
