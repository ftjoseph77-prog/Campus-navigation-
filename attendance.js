const KEY="ajiet-att";
let db={};
try{db=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let LOCS={};
try{LOCS=JSON.parse(localStorage.getItem("ajiet-att-loc"))||{}}catch(e){}
async function load_(){
  try{
    const A=(await DB.get("att"))||{},L=(await DB.get("attloc"))||{};
    Object.keys(A).forEach(d=>Object.keys(A[d]||{}).forEach(s=>{db[d+"|"+s]=A[d][s]}));
    Object.keys(L).forEach(d=>Object.keys(L[d]||{}).forEach(s=>{LOCS[d+"|"+s]=L[d][s]}));
  }catch(e){}
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Where the student was when marking Present (only for QR attendance). k = "date|subject", u = USN.
function where_(k,u,short){
  const l=(LOCS[k]||{})[u];
  if(!l)return "-";
  const la=Number(l.lat),lo=Number(l.lon);
  if(!isFinite(la)||!isFinite(lo))return "-";
  const d=Number(l.dist)||0;
  const head=l.on?'<span class="P">On campus</span>':`<span class="A">Outside campus (${d>=1000?(d/1000).toFixed(1)+" km":d+" m"} away)</span>`;
  const map=`<a href="https://www.google.com/maps?q=${la},${lo}" target="_blank" rel="noopener">Map</a>`;
  if(short)return `${head} · ${map}`;
  return `${head}${l.addr?`<br><small>${esc(l.addr)}</small>`:""}<br>${map}`;
}
SUBJECTS.forEach(s=>sub.add(new Option(s)));
STUDENTS.forEach(([u,n])=>usn.add(new Option(u+" - "+n,u)));
date.value=date.max=new Date().toLocaleDateString("en-CA");
function roll_(){
  const r=db[date.value+"|"+sub.value]||{};
  roll.innerHTML=STUDENTS.map(([u,n])=>`<div class="st"><span>${n}<br><small>${u}</small>${(LOCS[date.value+"|"+sub.value]||{})[u]?`<br><small>${where_(date.value+"|"+sub.value,u,1)}</small>`:""}</span><select data-u="${u}" aria-label="${n}"><option value="">Not marked</option><option value="P"${r[u]=="P"?" selected":""}>Present</option><option value="A"${r[u]=="A"?" selected":""}>Absent</option></select></div>`).join("");
  msg.textContent="";
}
function mine_(){
  const rows=Object.keys(db).sort().reverse().map(k=>[...k.split("|"),(db[k]||{})[usn.value]]).filter(x=>x[2]);
  if(!rows.length){mine.innerHTML='<p class="muted">No attendance marked yet.</p>';return}
  const p=rows.filter(x=>x[2]=="P").length,by={};
  rows.forEach(x=>{const b=by[x[1]]=by[x[1]]||[0,0];b[1]++;if(x[2]=="P")b[0]++});
  const subs=Object.entries(by).map(([s,[a,b]])=>`<tr><td>${esc(s)}</td><td>${Math.round(a/b*100)}% (${a} of ${b})</td></tr>`).join("");
  mine.innerHTML=`<p class="sum">${Math.round(p/rows.length*100)}% (${p} of ${rows.length} classes)</p><table><tr><th>Subject</th><th>Attendance</th></tr>${subs}</table><table><tr><th>Date</th><th>Subject</th><th>Status</th><th>Location</th></tr>${rows.map(([d,s,v])=>`<tr><td>${d}</td><td>${esc(s)}</td><td class="${v}">${v=="P"?"Present":"Absent"}</td><td>${v=="P"?where_(d+"|"+s,usn.value):"-"}</td></tr>`).join("")}</table>`;
}
save.onclick=async()=>{
  const all=[...roll.querySelectorAll("select")];
  if(!date.value||all.some(s=>!s.value)){msg.textContent="Choose a date and mark every student.";return}
  const rec=Object.fromEntries(all.map(s=>[s.dataset.u,s.value]));
  db[date.value+"|"+sub.value]=rec;
  try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}
  try{await DB.put("att/"+date.value+"/"+sub.value,rec);msg.textContent="Attendance saved. Students can see it now."}
  catch(e){msg.textContent="Could not reach the database. Saved on this phone only."}
  mine_();
};
date.onchange=sub.onchange=async()=>{await load_();roll_()};usn.onchange=async()=>{await load_();mine_()};roll_();mine_();load_().then(()=>{roll_();mine_()});
