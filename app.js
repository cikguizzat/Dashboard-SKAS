/* Rujukan Pantas SK@S: semua isi datang daripada data.js (window.SKAS). */
{
const D=window.SKAS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={
rumah:'<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>',tugas:'<path d="M9 4h6v3H9zM7 5H5v15h14V5h-2M8.5 13l2.2 2.2L15.5 11"/>',grid:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',papan:'<path d="M3 5h18v11H3zM8 20l4-4 4 4M7 9h6M7 12h4"/>',kalendar:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3M8 17h6"/>',
kompas:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',bangunan:'<path d="M4 20V8l8-4 8 4v12M2 20h20M9 20v-5h6v5M8 11h.01M12 11h.01M16 11h.01"/>',buku:'<path d="M12 6c-2-1.6-5-2-8-1.600V18c3-.4 6 0 8 1.600 2-1.600 5-2 8-1.600V4.400C17 4 14 4.400 12 6zM12 6v13.600"/>',piala:'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.500 5 4 5M16 6h4c0 3-1.500 5-4 5M12 14v4M8 20h8M9.500 18h5"/>',murid:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.300 3.300 0 0 1 0 6.200M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>',
bendera:'<path d="M5 21V4M5 5c5-3 8 3 14 0v9c-6 3-9-3-14 0"/>',mata:'<path d="M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>',data:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',jk:'<circle cx="12" cy="12" r="3.500"/><circle cx="12" cy="4" r="1.800"/><circle cx="5" cy="17" r="1.800"/><circle cx="19" cy="17" r="1.800"/><path d="M12 6v2.500M6.500 16l2.500-2M17.500 16 15 14"/>',duit:'<path d="M3 7h18v11H3z"/><circle cx="12" cy="12.500" r="2.700"/><path d="M6.500 12.500h.01M17.500 12.500h.01"/>',
kanan:'<path d="m9 5 7 7-7 7"/>',kiri:'<path d="m15 5-7 7 7 7"/>',fail:'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',salin:'<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',kosong:'<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const A=D.aspek,byId=Object.fromEntries(A.map(a=>[a.id,a])),G=D.kumpulan,RN=['i','ii','iii','iv'];
const G4=A.filter(a=>a.g==='4');

/* simpanan pada peranti */
const KEY='skas-v1';let S={peran:'guru',t:{},sop:{},tapis:false};
try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&typeof x==='object')S={...S,...x,t:x.t||{},sop:x.sop||{}}}catch(e){}
if(!D.peranan.some(r=>r.id===S.peran))S.peran='guru';
const simpan=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const peran=()=>D.peranan.find(r=>r.id===S.peran);

/* rujukan sumber: "P46" = Panduan m.s. 46 */
const src=(...r)=>`<span class="srcs">${r.filter(Boolean).map(x=>{const s=D.sumber[x[0]];return `<span class="src" title="${esc(s.n)}">${ic('fail')}${esc(s.s)}, m.s. ${esc(x.slice(1))}</span>`}).join('')}</span>`;
const julat=m=>m.length>1?m[0]+'–'+m[m.length-1]:String(m[0]);

/* enjin skor: ikut syarat skor dalam Instrumen. null = belum ditanda, 'x' = gabungan tidak dinyatakan */
const BAND={6:['90–100%','80–89%','50–79%','1–49%','0%'],7:['50–100%','25–49%','10–24%','Kurang 10%','0%']};
function kira(r,k,b,z){
 const n=k.filter(Boolean).length,i=!!k[0];
 if(r>=6){
  const m=k.slice(1).filter(Boolean).length;
  if(b==null)return null;
  if(b===0&&m===3)return 4;if(b===1&&m>=2)return 3;if(b===2&&m>=1)return 2;if(b===3&&m>=1)return 1;if(b===4&&m===0)return 0;
  return 'x';
 }
 if(!n)return z?0:null;
 if(n===k.length)return 4;
 if(r===3)return n;
 if(r===4)return i?(n>1?3:1):(n>1?2:1);
 if(r===0||r===2)return i?(n>1?3:2):1;
 if(r===1)return i?n:'x';
 if(r===5)return i?(n===3?3:n===2?2:'x'):1;
 return null;
}
window.SKAS_kira=kira;
const st=(a,t)=>S.t[a.id+t.h]||{k:t.k.map(()=>0)};
const skor=(a,t)=>{const s=st(a,t);return kira(t.r,s.k,s.b,s.z)};
const kemajuan=a=>{let siap=0,mata=0;a.t.forEach(t=>{const s=skor(a,t);if(s!=null){siap++;if(s!=='x')mata+=s}});return{siap,jum:a.t.length,mata,maks:a.t.length*4}};

/* ---------- carian ---------- */
const nm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const SIN={rph:['rph','rancangan pelajaran harian'],rpt:['rpt','rancangan pelajaran tahunan'],koko:['kokurikulum'],'ko-kurikulum':['kokurikulum'],cerap:['cerap','pencerapan','dicerap'],cerapan:['pencerapan','dicerap'],pencerapan:['pencerapan','dicerap'],observe:['pencerapan'],link:['link','pautan'],duit:['kewangan','perbelanjaan'],bajet:['perbelanjaan','kewangan'],bukti:['evidens','bukti'],eviden:['eviden'],pibg:['pibg','ibu bapa'],exam:['peperiksaan'],periksa:['peperiksaan'],tarikh:['tarikh','takwim'],deadline:['takwim','tarikh'],pbd:['pbd','pentaksiran bilik darjah','pentaksiran'],kaunselor:['kaunselor','kaunseling'],hem:['hem','hal ehwal murid'],laptop:['peranti'],pengetua:['pgb','pengetua'],'guru besar':['pgb'],excel:['excel','tapak standard 4'],macro:['macros','tapak standard 4'],kelab:['kelab'],ponteng:['kehadiran','disiplin'],gambar:['gambar'],buli:['disiplin'],kbat:['kritis'],buku:['latihan','hasil kerja','buku']};
const IDX=[];
const tambah=(j,o)=>IDX.push({j,...o,_t:nm(o.t),_b:nm(o.t+' '+(o.b||'')+' '+(o.w||''))});
A.forEach(a=>{tambah('Aspek',{kod:a.id,g:a.g,t:a.n,b:a.std,w:a.id+' '+a.apn+' '+a.cara,go:'a-'+a.id,r:['I'+julat(a.ms)]});
 a.t.forEach(t=>tambah('Tindakan',{kod:a.id,g:a.g,t:t.x,b:t.k.map((x,i)=>`(${RN[i]}) ${x}`).join('; '),w:a.n,go:'a-'+a.id,h:t.h,r:['I'+t.p]}))});
const seen={};D.peranan.forEach(r=>r.sop.forEach(s=>{if(seen[s[0]])return;seen[s[0]]=1;tambah('SOP',{t:s[0],b:'Untuk: '+D.peranan.filter(q=>q.sop.some(z=>z[0]===s[0])).map(q=>q.n).join(', '),go:'tugas',pr:r.id,r:[s[1]]})}));
D.soalan.forEach((f,i)=>tambah('Soalan',{t:f[1],b:f[2],w:f[0],go:'r-soalan',fi:i,r:f.slice(3)}));
D.aliran.forEach(k=>k[2].forEach(l=>tambah('Urutan',{t:l[0],b:k[0]+': '+l[1],w:'urutan aliran proses kerja',go:'r-urutan',r:l.slice(2)})));
D.singkatan.forEach(s=>tambah('Singkatan',{t:s[0],b:s[1],go:'r-singkatan',r:s.slice(2)}));
const re=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function cari(q){
 q=nm(q).trim();if(!q)return[];
 const tok=q.split(/\s+/).map(t=>SIN[t]||[t]);
 const rx=tok.map(alt=>new RegExp('(^|[^a-z0-9])('+alt.map(re).join('|')+')'));
 const kod=/^\d(\.\d)*\.?$/.test(q);
 const out=[];
 for(const d of IDX){
  if(kod){if(d.kod&&(d.kod+'.').startsWith(q.replace(/\.$/,'')+'.'))out.push([d.j==='Aspek'?9:3,d]);continue}
  if(!rx.every(r=>r.test(d._b)))continue;
  let s=rx.reduce((n,r)=>n+(r.test(d._t)?4:1),0);if(d.j==='Singkatan'&&d._t===q)s+=9;out.push([s,d]);
 }
 return out.sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
function tanda(s,q){
 const alt=nm(q).trim().split(/\s+/).filter(Boolean).flatMap(t=>SIN[t]||[t]).filter(t=>t.length>1).map(re);
 if(!alt.length)return esc(s);
 const r=new RegExp('('+alt.sort((a,b)=>b.length-a.length).join('|')+')','ig');
 return String(s).split(r).map((x,i)=>i%2?`<mark>${esc(x)}</mark>`:esc(x)).join('');
}

/* ---------- paparan ---------- */
const app=$('#app');let jenis='Semua',sel4='4.1.1',gTapis='semua',soalanBuka=null,tindakanBuka=null,semuaHasil=false;
const NAV=[['utama','Utama','rumah'],['tugas','Tugas Saya','tugas'],['aspek','Aspek','grid'],['pdpc','PdPc','papan'],['r-urutan','Rujukan','buku']];
$('#nav').innerHTML=NAV.map(n=>`<button data-go="${n[0]}">${ic(n[2])}<span>${n[1]}</span></button>`).join('');
$('#contoh').innerHTML=['RPH','Evidens','Gambar Aktiviti','Pencerapan Kedua','PBD','Kelab'].map(x=>`<button data-q="${x}">${x}</button>`).join('');
/* tahun hak cipta ikut tarikh semasa di Malaysia */
const tahun=()=>{try{return new Intl.DateTimeFormat('en-GB',{year:'numeric',timeZone:'Asia/Kuala_Lumpur'}).format(new Date())}catch(e){return String(new Date().getFullYear())}};
$('#hak').textContent=D.hak.replace('©','© '+tahun());

function vUtama(){
 const r=peran(),my=new Set([...r.a]);
 const tick=A.reduce((n,a)=>n+kemajuan(a).siap,0),jt=A.reduce((n,a)=>n+a.t.length,0);
 return `<div class="atas"><div><h2>Peta ${A.length} Aspek</h2><p class="lead">Tekan satu aspek untuk melihat tindakan, syarat skor dan senarai semak.</p>
 <label class="suis"><input type="checkbox" id="tapis" ${S.tapis?'checked':''}><span>Serlahkan aspek saya: ${esc(r.n)}</span></label></div>
 <div class="maju">${donat(tick,jt,'tindakan ditanda',7.5)}<p><b>${tick} daripada ${jt} tindakan telah ditanda.</b> Jalur di bawah setiap petak ialah kemajuan anda.</p></div></div>
 <div class="peta">${G.map(g=>`<div class="baris" data-g="${g.id}"><button data-go="aspek" data-gt="${g.id}">${ic(g.i)}<span><b>${esc(g.x)}</b><span>${g.n}, ${A.filter(a=>a.g===g.id).length} aspek</span></span></button><div class="jub">${A.filter(a=>a.g===g.id).map(a=>{const k=kemajuan(a);return `<button data-go="a-${a.id}" class="${S.tapis&&!my.has(a.id)?'pudar':''}" aria-label="${a.id} ${esc(a.n)}, ${k.siap} daripada ${k.jum} ditanda"><b>${a.id}</b><span>${esc(a.n)}</span><i style="width:${k.siap/k.jum*100}%"></i></button>`}).join('')}</div></div>`).join('')}</div>`;
}
function vCari(q){
 const h=cari(q),J=['Semua','Aspek','Tindakan','SOP','Soalan','Urutan','Singkatan'],c=x=>x==='Semua'?h.length:h.filter(d=>d.j===x).length;
 if(jenis!=='Semua'&&!c(jenis))jenis='Semua';
 let L=h.filter(d=>jenis==='Semua'||d.j===jenis),pot=L;
 if(jenis==='Semua'&&!semuaHasil){const n={};pot=L.filter(d=>(n[d.j]=(n[d.j]||0)+1)<=4)}
 const ut={Aspek:0,Soalan:1,SOP:2,Tindakan:3,Urutan:4,Singkatan:5};if(jenis==='Semua')pot=[...pot].sort((a,b)=>ut[a.j]-ut[b.j]);
 return `<h2>${h.length?h.length+' Hasil bagi':'Tiada Hasil bagi'} "${esc(q)}"</h2>${h.length?`<div class="jenis" role="group" aria-label="Tapis hasil">${J.filter(x=>c(x)).map(x=>`<button class="cip" data-j="${x}" aria-pressed="${x===jenis}">${x} ${c(x)}</button>`).join('')}</div>
 <div class="hasil">${pot.map(d=>`<button class="has" ${d.g?`data-g="${d.g}"`:''} data-go="${d.go}" ${d.h?`data-h="${d.h}"`:''} ${d.pr?`data-pr="${d.pr}"`:''} ${d.fi!=null?`data-fi="${d.fi}"`:''}><span class="kod">${d.kod||d.j}</span><span><b>${tanda(d.t,q)}</b><p>${tanda(d.b,q)}</p></span>${src(...d.r)}</button>`).join('')}</div>${pot.length<L.length?`<div class="antara"><button class="btn b" id="lagi">Tunjuk semua ${L.length} hasil</button></div>`:''}`:`<p class="lead">Cuba perkataan yang lebih pendek, nombor aspek seperti 2.3.1, atau pilih aspek daripada peta.</p><div class="antara"><button class="btn" data-go="utama">Lihat peta aspek</button></div>`}`;
}
const baris=a=>{const k=kemajuan(a);return `<button class="asp" data-g="${a.g}" data-go="a-${a.id}"><span class="kod">${a.id}</span><span><b>${esc(a.n)}</b><small>${esc(a.std)}</small></span><span class="kj">${k.siap}/${k.jum}<span class="sr"> tindakan ditanda</span></span></button>`};
const donat=(n,j,apa='langkah selesai',fs=11)=>{const p=j?n/j*100:0;return `<svg class="don" viewBox="0 0 42 42" role="img" aria-label="${n} daripada ${j} ${apa}"><circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--line)" stroke-width="5"/><circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--m)" stroke-width="5" stroke-dasharray="${p} ${100-p}" transform="rotate(-90 21 21)"/><text x="21" y="${21+fs*.36}" font-size="${fs}" text-anchor="middle">${n}/${j}</text></svg>`};
function vTugas(){
 const r=peran(),d=S.sop[r.id]||{},n=r.sop.filter((_,i)=>d[i]).length;
 return `<h2>Tugas Saya</h2><p class="lead">Pilih peranan. Senarai ini berdasarkan cadangan agihan dalam Panduan. Ikut lantikan sebenar di sekolah.</p>
 <div class="per" role="group" aria-label="Peranan">${D.peranan.map(x=>`<button data-pr="${x.id}" aria-pressed="${x.id===r.id}">${ic(x.i)}<span>${esc(x.n)}</span></button>`).join('')}</div>
 <div class="dua"><section><div class="kep">${donat(n,r.sop.length)}<div><h3>Langkah untuk ${esc(r.n)}</h3><p class="lead">${esc(r.x)}</p></div></div>
 <ol class="lang">${r.sop.map((s,i)=>`<li><label class="tk"><input type="checkbox" id="sop-${r.id}-${i}" data-sop="${i}" ${d[i]?'checked':''}><span><span class="tt">${esc(s[0])}</span><br>${src(s[1])}</span></label></li>`).join('')}</ol>
 <div class="antara"><button class="btn b" id="resop">${ic('kosong')}Kosongkan tanda langkah</button></div></section>
 <section style="margin-top:0">${r.a.length?`<h3>Aspek Berkaitan (${r.a.length})</h3><div class="sen">${r.a.map(i=>baris(byId[i])).join('')}</div>`:`<h3>Tiada Aspek Khusus</h3><p class="lead">Peranan ini menyelaras semua standard. Lihat semua aspek pada menu Aspek.</p>`}
 ${r.b.length?`<h3 style="margin-top:26px">Aspek Lain yang Mungkin Melibatkan Anda</h3><p class="lead">${esc(r.bx)}</p><div class="sen">${r.b.map(i=>baris(byId[i])).join('')}</div>`:''}<p class="kunci">${r.id==='pgb'?src('P7'):r.id==='guru'?src('P6','P8'):src('P7','P8')}</p></section></div>`;
}
function vAspek(){
 return `<h2>Semua Aspek</h2><div class="jenis" role="group" aria-label="Tapis standard"><button class="cip" data-gt="semua" aria-pressed="${gTapis==='semua'}">Semua ${A.length}</button>${G.map(g=>`<button class="cip" data-g="${g.id}" data-gt="${g.id}" aria-pressed="${gTapis===g.id}">${g.n.replace('Standard ','')} ${esc(g.x.replace('Pengurusan ','').replace(/ \(PdPc\)/,'').replace('Pembelajaran dan Pemudahcaraan','PdPc'))}</button>`).join('')}</div>
 ${G.filter(g=>gTapis==='semua'||gTapis===g.id).map(g=>{const L=A.filter(a=>a.g===g.id);return `<section data-g="${g.id}" style="margin-top:26px"><h3 class="jud">${ic(g.i)}<span>${g.n}: ${esc(g.x)} (${L.length} Aspek)</span></h3><div class="sen dwi">${L.map(baris).join('')}</div></section>`}).join('')}`;
}
function panel(a,t){
 const s=st(a,t),v=skor(a,t),id=(a.id+t.h).replace(/\./g,'-'),R=D.skor[t.r],part=t.r>=6;
 const kr=(x,i)=>`<label class="tk"><input type="checkbox" id="k-${id}-${i}" data-a="${a.id}" data-t="${t.h}" data-i="${i}" ${s.k[i]?'checked':''}><span><span class="rn">(${RN[i]})</span> ${esc(x)}</span></label>`;
 const empat=part?t.k.map((x,i)=>`(${RN[i]}) ${x}`).join('; '):`memenuhi semua perkara (i) hingga (${RN[t.k.length-1]})`;
 return `<article class="tin" data-g="${a.g}" id="t-${id}"><header><h3><span>${t.h})</span> ${esc(t.x)}</h3>${kotak(v)}</header>
 <div class="kri">${part?`<div class="tk" style="cursor:default;display:block"><span class="rn">(i)</span> Pelibatan murid<div class="tg" role="group" aria-label="Peratus pelibatan murid">${BAND[t.r].map((b,i)=>`<button data-b="${i}" data-a="${a.id}" data-t="${t.h}" aria-pressed="${s.b===i}">${b}</button>`).join('')}</div></div>${t.k.slice(1).map((x,i)=>kr(x,i+1)).join('')}`:t.k.map(kr).join('')+`<label class="tk"><input type="checkbox" id="z-${id}" data-a="${a.id}" data-t="${t.h}" data-z="1" ${s.z?'checked':''}><span class="tt">Tiada satu pun dipenuhi</span></label>`}</div>
 <p class="amar" ${v==='x'?'':'hidden'}>Instrumen tidak menyatakan skor bagi gabungan ini. Bincangkan dengan ${a.g==='4'?'pencerap':'JKSKPM'}.</p>
 <details class="syr" ${innerWidth>700?'open':''}><summary>Syarat Skor 4 hingga 0${ic('kanan')}</summary><ul class="tan">${[empat,...R].map((x,i)=>`<li data-s="${4-i}" class="${v===4-i?'kini':''}"><b>${4-i}</b><span>${esc(x.replace(/^i\. (.*) ii\. (.*)$/,'(i) $1; (ii) $2'))}</span></li>`).join('')}</ul></details></article>`;
}
const kotak=v=>`<div class="sk ${v!=null?'ada':''}" aria-live="polite"><b>${v==null?'–':v==='x'?'?':v}</b>${v==null?'belum':v==='x'?'semak':'skor'}</div>`;
function vDetail(id){
 const a=byId[id],g=G.find(x=>x.id===a.g),i=A.indexOf(a),e=D.evidens[a.g],k=kemajuan(a);
 return `<button class="btn b" data-go="aspek">${ic('kiri')}Semua Aspek</button>
 <div class="kepala" data-g="${a.g}"><div class="n">${g.n}: ${esc(g.x)}</div><h2>${a.id} ${esc(a.std)}</h2><p>${esc(a.cara)}</p></div>
 <div class="lay"><div data-g="${a.g}"><h3>${esc(a.intro)}</h3><p class="lead">Tanda perkara yang telah dipenuhi. Skor dikira mengikut syarat dalam Instrumen dan hanya untuk semakan sendiri.</p>${a.t.map(t=>panel(a,t)).join('')}
 <div class="antara">${i?`<button class="btn b" data-go="a-${A[i-1].id}">${ic('kiri')}${A[i-1].id}</button>`:''}${i<A.length-1?`<button class="btn" data-go="a-${A[i+1].id}">${A[i+1].id} ${esc(A[i+1].n)}${ic('kanan')}</button>`:''}<button class="btn b" data-kosong="${a.id}">${ic('kosong')}Kosongkan aspek ini</button></div></div>
 <aside class="sisi" data-g="${a.g}"><div><h3>${a.g==='4'?'Pelaksana (PPS)':'Cadangan Pelaksana (PPS)'}</h3><p>${esc(a.pps)}.</p>${src('P'+a.ppsP)}</div>
 <div><h3>Kriteria Kritikal</h3><p>${esc(a.kr)}</p></div>${a.nota?`<div><h3>Nota</h3><p>${esc(a.nota)}</p></div>`:''}
 ${e?`<div><h3>Contoh Kategori Evidens ${g.n}</h3><ul>${e[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p style="margin:8px 0">Pilih yang berkaitan dengan aspek ini. Tulis nama dokumen sebenar, bukan pautan.</p>${src('P'+e[0],e[0]===49?'':'P49')}</div>`:''}
 <div><h3>Sumber Aspek</h3>${src('I'+julat(a.ms))}</div></aside></div>`;
}
function ringkas4(){let m=0,s=0,j=0,x=0;G4.forEach(a=>a.t.forEach(t=>{j++;const v=skor(a,t);if(v==='x')x++;else if(v!=null){s++;m+=v}}));return{m,s,j,x,maks:j*4}}
const carta4=()=>G4.map(a=>{const k=kemajuan(a);return `<button data-s4="${a.id}" aria-pressed="${a.id===sel4}"><b>${a.id}</b><span>${esc(a.n)}</span><span class="bar"><i style="width:${k.mata/k.maks*100}%"></i></span><span>${k.mata}/${k.maks} mata</span></button>`}).join('');
const jum4=()=>{const r=ringkas4();return `<div class="jum">${r.m}<small> / ${r.maks} mata</small></div><p class="lead">${r.s} daripada ${r.j} tindakan sudah ada skor.${r.x?` ${r.x} perlu dibincangkan.`:''} Jumlah ini hasil tambah mudah, bukan skor rasmi.</p>`};
function vPdpc(){
 const a=byId[sel4],i=G4.indexOf(a);
 return `<div data-g="4"><h2>Semak Sendiri Sebelum Dicerap</h2><p class="lead">Cuba skor bagi 8 aspek Standard 4. Latihan ini untuk diri sendiri sahaja. Pencerapan kendiri rasmi tetap dibuat dalam instrumen dan sistem sekolah.</p>
 <div class="dua" style="margin-top:16px"><div class="g8" id="g8">${carta4()}</div><div><div id="j4">${jum4()}</div>
 <div class="antara" style="margin-top:12px"><button class="btn b" id="salin4">${ic('salin')}Salin ringkasan</button><button class="btn b" id="kosong4">${ic('kosong')}Kosongkan semua</button></div>
 <h3 style="margin-top:20px">Taraf Pencerapan PdP</h3><table><tbody>${D.tarafPdP.map(x=>`<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join('')}</tbody></table><p class="lead" style="font-size:15px">Taraf ini dalam peratus. Fail rujukan tidak menyatakan cara menukar mata kepada peratus, jadi peratus tidak dikira di sini. ${src('P47')}</p></div></div>
 <section id="p4"><h2>${a.id} ${esc(a.std)}</h2><p class="lead">${esc(a.cara)} ${src('I'+julat(a.ms))}</p>${a.t.map(t=>panel(a,t)).join('')}<div class="antara">${i<G4.length-1?`<button class="btn" data-s4="${G4[i+1].id}" data-turun="1">Seterusnya: ${G4[i+1].id} ${esc(G4[i+1].n)}${ic('kanan')}</button>`:`<button class="btn" id="atas4">Lihat ringkasan skor</button>`}</div></section></div>`;
}
const SUB=[['r-urutan','Urutan Kerja'],['r-soalan','Soalan Lazim'],['r-skor','Skor dan Taraf'],['r-singkatan','Singkatan'],['r-sumber','Sumber']];
function vRuj(v){
 const isi={
 'r-urutan'(){return `<h2>Urutan Kerja SK@S</h2><p class="lead">Tiga komponen diisi mengikut urutan masing-masing, kemudian diikuti Rumusan dan Perakuan. ${src('P13')}</p>
  <div class="ali">${D.aliran.map(k=>`<section data-g="${k[1]}"><h3>${esc(k[0])}</h3><ol>${k[2].map(l=>`<li><span>${esc(l[0])}</span><b>${esc(l[1])}</b>${src(...l.slice(2))}</li>`).join('')}</ol></section>`).join('')}</div>
  <div class="strip">${ic('info')}<div>Tempoh pengisian mengikut ketetapan Jemaah Nazir. Rujuk takwim semasa dalam dashboard sub-modul SKPM Kualiti@Sekolah. ${src('P4')}</div></div>`},
 'r-soalan'(){const K=[...new Set(D.soalan.map(f=>f[0]))];return `<h2>Soalan Lazim</h2>${K.map(k=>`<section style="margin-top:24px"><h3 style="margin-bottom:8px">${k}</h3>${D.soalan.map((f,i)=>f[0]!==k?'':`<details id="s-${i}" ${soalanBuka===i?'open':''}><summary>${esc(f[1])}${ic('kanan')}</summary><div>${esc(f[2])}<br>${src(...f.slice(3))}</div></details>`).join('')}</section>`).join('')}`},
 'r-skor'(){const c=(L,g,x,mx)=>L.map(k=>`<div class="cb" data-g="${g}"><span>${k[0]} ${esc(k[1])}</span><span class="bar"><i style="width:${k[2]/mx*100}%"></i></span><b>${k[2]}${x}</b></div>`).join('');
  return `<h2>Skor dan Taraf</h2><div class="dua"><section><h3>Wajaran Standard 5</h3><p class="lead">Kemenjadian Murid, Pencapaian Guru dan Sekolah. ${src('P62')}</p>${c(D.wajaran5,'3.1','%',50)}</section><section style="margin-top:0"><h3>Skor Kekuatan Kami</h3><p class="lead">Jumlah 100. Skor ini tidak menentukan taraf sekolah. ${src('P43')}</p>${c(D.kekuatan,'3.2','',20)}</section></div>
  <section><h3>Taraf Sekolah</h3><p class="lead">Setiap taraf turut mempunyai syarat tentang cara sekolah diurus. Rujuk Jadual 22 untuk deskripsi penuh.</p><table class="stack"><thead><tr><th>Taraf</th><th>Syarat Pencapaian</th><th>Sumber</th></tr></thead><tbody>${D.tarafSekolah.map(x=>`<tr><td><b>${x[0]}</b></td><td>${esc(x[1])}</td><td>${src('P'+x[2])}</td></tr>`).join('')}</tbody></table></section>`},
 'r-singkatan'(){return `<h2>Singkatan</h2><div class="sin">${D.singkatan.map(s=>`<div><b>${esc(s[0])}</b><br>${esc(s[1])}<br>${src(...s.slice(2))}</div>`).join('')}</div>`},
 'r-sumber'(){return `<h2>Sumber Rujukan</h2><p class="lead">Nombor muka surat pada setiap isi merujuk kepada dokumen ini. Laman ini disusun oleh sekolah dan bukan laman rasmi KPM.</p><table class="stack"><thead><tr><th>Dokumen</th><th>Kandungan</th></tr></thead><tbody>${Object.values(D.sumber).map(s=>`<tr><td><b>${esc(s.n)}</b></td><td>${esc(s.k)}.</td></tr>`).join('')}</tbody></table>`}};
 return `<div class="jenis" role="group" aria-label="Bahagian rujukan" style="margin:0 0 22px">${SUB.map(s=>`<button class="cip" data-go="${s[0]}" aria-pressed="${s[0]===v}">${s[1]}</button>`).join('')}</div>${(isi[v]||isi['r-urutan'])()}`;
}

/* ---------- laluan ---------- */
const q=$('#q');let kini='utama';
const laluan=()=>{const h=location.hash.slice(1);if(/^a-/.test(h)){const id=h.slice(2).replace(/-/g,'.');if(byId[id])return 'a-'+id}return ['tugas','aspek','pdpc',...SUB.map(s=>s[0])].includes(h)?h:'utama'};
function lukis(){
 const c=q.value.trim();$('#padam').hidden=!c;document.body.classList.toggle('dalam',!c&&kini!=='utama');
 app.innerHTML=c?vCari(c):kini==='utama'?vUtama():kini==='tugas'?vTugas():kini==='aspek'?vAspek():kini==='pdpc'?vPdpc():kini[0]==='a'?vDetail(kini.slice(2)):vRuj(kini);
 const n=c?'':kini==='aspek'||/^a-/.test(kini)?'aspek':/^r-/.test(kini)?'r-urutan':kini;
 $$('#nav button').forEach(b=>b.dataset.go===n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
}
const keAtas=()=>{const y=$('main').getBoundingClientRect().top+scrollY-(innerWidth>700?60:$('nav.tab').offsetHeight);if(scrollY>y||kini!=='utama')scrollTo(0,Math.max(0,y))};
function pergi(v){
 q.value='';kini=v;const h='#'+v.replace(/\./g,'-');
 if(location.hash!==h){dariKita=true;location.hash=h}
 lukis();keAtas();
 if(tindakanBuka){const e=$('#t-'+(v.slice(2)+tindakanBuka).replace(/\./g,'-'));e&&e.scrollIntoView({block:'start'});tindakanBuka=null}
 if(soalanBuka!=null){const e=$('#s-'+soalanBuka);e&&e.scrollIntoView({block:'center'});soalanBuka=null}
}
let dariKita=false;
addEventListener('hashchange',()=>{if(dariKita){dariKita=false;return}q.value='';kini=laluan();lukis();keAtas()});
let masa;q.addEventListener('input',()=>{clearTimeout(masa);masa=setTimeout(()=>{jenis='Semua';semuaHasil=false;lukis()},120)});
q.addEventListener('keydown',e=>{if(e.key==='Enter'){lukis();q.blur();keAtas()}if(e.key==='Escape'){q.value='';lukis()}});
let tt;function toast(s){$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=s;document.body.append(d);clearTimeout(tt);tt=setTimeout(()=>d.remove(),2600)}

let sah=null;function pasti(b,f){if(sah===b.id||sah===b.dataset.kosong){sah=null;f()}else{sah=b.id||b.dataset.kosong;const h=b.innerHTML;b.textContent='Tekan sekali lagi untuk padam';setTimeout(()=>{if(b.isConnected&&sah){b.innerHTML=h;sah=null}},3500)}}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.q){q.value=d.q;jenis='Semua';semuaHasil=false;lukis();return}
 if(b.id==='padam'){q.value='';lukis();q.focus();return}
 if(d.j){jenis=d.j;lukis();return}
 if(b.id==='lagi'){semuaHasil=true;lukis();return}
 if(d.go){if(d.gt)gTapis=d.gt;if(d.h)tindakanBuka=d.h;if(d.pr&&!peran().sop.some(s=>s[0]===b.querySelector('b').textContent)){S.peran=d.pr;simpan()}if(d.fi!=null)soalanBuka=+d.fi;pergi(d.go);return}
 if(d.gt){gTapis=d.gt;lukis();return}
 if(d.pr){S.peran=d.pr;simpan();lukis();$(`[data-pr="${d.pr}"]`)?.focus({preventScroll:true});return}
 if(d.s4){sel4=d.s4;lukis();if(d.turun||innerWidth<900)$('#p4').scrollIntoView();return}
 if(b.id==='atas4'){keAtas();return}
 if(d.b!=null){const s=ubah(d.a,d.t);s.b=s.b===+d.b?null:+d.b;$$(`[data-b][data-a="${d.a}"][data-t="${d.t}"]`).forEach(x=>x.setAttribute('aria-pressed',s.b===+x.dataset.b));segar(d.a,d.t);return}
 if(d.kosong){pasti(b,()=>{byId[d.kosong].t.forEach(t=>delete S.t[d.kosong+t.h]);simpan();lukis();toast('Tanda aspek ini telah dikosongkan')});return}
 if(b.id==='kosong4'){pasti(b,()=>{G4.forEach(a=>a.t.forEach(t=>delete S.t[a.id+t.h]));simpan();lukis();toast('Semua skor cubaan telah dikosongkan')});return}
 if(b.id==='resop'){pasti(b,()=>{delete S.sop[S.peran];simpan();lukis()});return}
 if(b.id==='salin4'){const r=ringkas4(),t=['Semakan sendiri PdPc (skor cubaan, bukan rasmi)',...G4.map(a=>{const k=kemajuan(a);return `${a.id} ${a.n}: ${k.mata}/${k.maks} mata, ${k.siap}/${k.jum} tindakan ditanda`}),`Jumlah: ${r.m}/${r.maks} mata`].join('\n');
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Ringkasan telah disalin'),()=>toast('Tidak dapat menyalin pada peranti ini'));return}
});
function ubah(id,h){const a=byId[id],t=a.t.find(x=>x.h===h);return S.t[id+h]||(S.t[id+h]={k:t.k.map(()=>0)})}
function segar(id,h){
 const a=byId[id],t=a.t.find(x=>x.h===h),s=S.t[id+h];if(s&&!s.k.some(Boolean)&&!s.z&&s.b==null)delete S.t[id+h];simpan();
 const v=skor(a,t),e=$('#t-'+(id+h).replace(/\./g,'-'));if(!e)return;
 $('.sk',e).outerHTML=kotak(v);$('.amar',e).hidden=v!=='x';$$('.tan li',e).forEach(l=>l.classList.toggle('kini',+l.dataset.s===v));
 if($('#g8')){$('#g8').innerHTML=carta4();$('#j4').innerHTML=jum4()}
}
document.addEventListener('change',e=>{
 const c=e.target,d=c.dataset;
 if(c.id==='tapis'){S.tapis=c.checked;simpan();lukis();$('#tapis').focus({preventScroll:true});return}
 if(d.sop!=null){const o=S.sop[S.peran]||(S.sop[S.peran]={});if(c.checked)o[d.sop]=1;else delete o[d.sop];simpan();const r=peran();$('.kep .don').outerHTML=donat(r.sop.filter((_,i)=>o[i]).length,r.sop.length);return}
 if(d.a){const s=ubah(d.a,d.t),e2=c.closest('.tin');if(d.z){s.z=c.checked?1:0;if(c.checked){s.k=s.k.map(()=>0);$$('[data-i]',e2).forEach(x=>x.checked=false)}}else{s.k[+d.i]=c.checked?1:0;if(c.checked&&s.z){s.z=0;const z=$('[data-z]',e2);if(z)z.checked=false}}segar(d.a,d.t)}
});
kini=laluan();lukis();
}
