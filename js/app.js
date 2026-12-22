(function(){
'use strict';
var LS_KEY='chaponost_live_v2', LS_HIST='chaponost_live_v2_hist', LS_LOGO='chaponost_live_v2_logo';
var QS=['Q1','Q2','Q3','Q4','OT'], QLEN={Q1:480000,Q2:480000,Q3:480000,Q4:480000,OT:300000};
var IC={
 ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3.2 3 3.2 9.8 0 12.8M18.4 5.6c-3.2 3-3.2 9.8 0 12.8"/>',
 miss:'<circle cx="12" cy="12" r="9"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>',
 ast:'<path d="M3 18c3-8 11-10 16-4"/><path d="M19.5 8.5V14H14"/>',
 reb:'<path d="M4 4h16"/><path d="M12 21V9"/><path d="M7 14l5-5 5 5"/>',
 stl:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 blk:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 tov:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
 pf:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
 fd:'<circle cx="15" cy="14" r="5"/><path d="M2 8h12v4H2zM6 8V5"/>',
 opp:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18"/>',
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
};
function svg(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
var T={
 FT_M:{ic:'ball',code:'+1',col:[22,163,74],l:'LF marqué',b:'+1<small>LF marqué</small>',c:'k-made big',pts:1},
 FT_X:{ic:'miss',code:'X1',col:[100,116,139],l:'LF raté',b:'✗1<small>LF raté</small>',c:'k-miss big'},
 P2_M:{ic:'ball',code:'+2',col:[22,163,74],l:'Tir 2 pts marqué',b:'+2<small>marqué</small>',c:'k-made big',pts:2},
 P2_X:{ic:'miss',code:'X2',col:[100,116,139],l:'Tir 2 pts raté',b:'✗2<small>raté</small>',c:'k-miss big'},
 P3_M:{ic:'ball',code:'+3',col:[22,163,74],l:'Tir 3 pts marqué',b:'+3<small>marqué</small>',c:'k-made big',pts:3},
 P3_X:{ic:'miss',code:'X3',col:[100,116,139],l:'Tir 3 pts raté',b:'✗3<small>raté</small>',c:'k-miss big'},
 AST:{ic:'ast',code:'PD',col:[234,88,12],l:'Passe décisive',b:'Passe Décisive',c:'k-AST'},
 ORB:{ic:'reb',code:'RO',col:[35,72,201],l:'Rebond offensif',b:'Reb Off',c:'k-ORB'},
 DRB:{ic:'reb',code:'RD',col:[20,163,139],l:'Rebond défensif',b:'Reb Def',c:'k-DRB'},
 STL:{ic:'stl',code:'INT',col:[124,58,237],l:'Interception',b:'Interception',c:'k-STL'},
 BLK:{ic:'blk',code:'CT',col:[14,116,144],l:'Contre',b:'Contre',c:'k-BLK'},
 TOV:{ic:'tov',code:'BP',col:[87,83,78],l:'Balle perdue',b:'Balle perdue',c:'k-TOV'},
 PF:{ic:'pf',code:'F',col:[220,38,38],l:'Faute',b:'Faute',c:'k-PF'},
 FD:{ic:'fd',code:'FP',col:[219,39,119],l:'Faute provoquée',b:'Faute provoquée',c:'k-FD'},
 O1:{ic:'opp',code:'ADV',col:[31,41,55],l:'Panier adverse +1',b:'Adv +1<small>panier adverse</small>',c:'k-opp',opp:1},
 O2:{ic:'opp',code:'ADV',col:[31,41,55],l:'Panier adverse +2',b:'Adv +2<small>panier adverse</small>',c:'k-opp',opp:2},
 O3:{ic:'opp',code:'ADV',col:[31,41,55],l:'Panier adverse +3',b:'Adv +3<small>panier adverse</small>',c:'k-opp',opp:3}
};
var ATT=['FT_X','FT_M','AST','TOV','P2_X','P2_M','ORB','PF','P3_X','P3_M','FD',null];
var DEF=['DRB','PF','O1','STL','FD','O2','BLK','TOV','O3'];
var COLS=[
 {k:'name',l:'Joueur',v:function(r){return r.name.toLowerCase()}},
 {k:'min',l:'Min',f:function(r){return fmtMin(r.min)}},
 {k:'pts',l:'Pts'},
 {k:'fg',l:'Tirs',f:function(r){return r.fgm+'/'+r.fga},v:function(r){return r.fgm}},
 {k:'fgp',l:'Tirs %',f:function(r){return pct(r.fgm,r.fga)},v:function(r){return r.fga?r.fgm/r.fga:-1}},
 {k:'tp',l:'3 pts',f:function(r){return r.tpm+'/'+r.tpa},v:function(r){return r.tpm}},
 {k:'ft',l:'LF',f:function(r){return r.ftm+'/'+r.fta},v:function(r){return r.ftm}},
 {k:'ftp',l:'LF %',f:function(r){return pct(r.ftm,r.fta)},v:function(r){return r.fta?r.ftm/r.fta:-1}},
 {k:'ast',l:'Passe D.'},{k:'orb',l:'Reb. Of'},{k:'drb',l:'Reb. D'},{k:'stl',l:'Intercep.'},
 {k:'blk',l:'Contres'},{k:'tov',l:'Balles P.'},{k:'fd',l:'F. prov.'},{k:'pf',l:'Fautes'}
];

function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function lsGet(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function clone(o){return JSON.parse(JSON.stringify(o))}
function fmtClock(ms){var s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function fmtMin(ms){var s=Math.floor((ms||0)/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function pct(a,b){return b?Math.round(a*100/b)+' %':'-'}
function fmtDate(iso){try{return new Date(iso).toLocaleDateString('fr-FR')}catch(e){return ''}}
function defPrefs(){var d=false;try{d=window.matchMedia('(prefers-color-scheme: dark)').matches}catch(e){}return {names:[],n:9,helper:true,theme:d?'dark':'light'}}

var S=lsGet(LS_KEY)||{v:2,updatedAt:0,match:null,prefs:defPrefs()};
if(!S.prefs)S.prefs=defPrefs();if(!S.prefs.theme)S.prefs.theme=defPrefs().theme;
var HIST=lsGet(LS_HIST)||[];
var LOGO=null;
(function(){try{fetch('assets/logo.jpg').then(function(r){return r.arrayBuffer()}).then(function(buf){var u=new Uint8Array(buf),b='',i;for(i=0;i<u.length;i+=8192)b+=String.fromCharCode.apply(null,u.subarray(i,i+8192));LOGO='data:image/jpeg;base64,'+btoa(b)}).catch(function(){})}catch(e){}})();
(function(){var sp=document.getElementById('splash');if(!sp)return;var im=document.getElementById('splogo'),rm=false;try{rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
 var go=function(){sp.classList.add('go')};im.onload=go;im.onerror=go;im.src='assets/logo.jpg';if(im.complete)go();
 var hide=function(){if(sp.classList.contains('out'))return;sp.classList.add('out');setTimeout(function(){if(sp.parentNode)sp.parentNode.removeChild(sp)},650)};
 sp.addEventListener('click',hide);setTimeout(hide,rm?1200:2700)})();
var UI={screen:(S.match&&!S.match.ended)?'live':'setup',sel:null,sugg:null,sheet:null,statsId:null,analysis:false,withFil:false,sort:{k:null,d:0},pendingIn:null,delArm:null,modal:null,setup:null,pdfMsg:'',pdfUrl:null,touched:false};
var running=false,lastTs=0,lastLs=0,timer=null,wake=null;
var DB=null,UID=null,DLS=null,INCLAUDE=false;

/* ---------- calculs ---------- */
function pName(m,id){for(var i=0;i<m.players.length;i++)if(m.players[i].id===id)return m.players[i].name||'Joueur';return '?'}
function blank(p){return {id:p.id,name:p.name||'Joueur',min:0,pts:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,ast:0,orb:0,drb:0,stl:0,blk:0,tov:0,pf:0,fd:0}}
function statMap(m){
 var r={};m.players.forEach(function(p){var s=blank(p);s.min=(m.min&&m.min[p.id])||0;r[p.id]=s});
 m.events.forEach(function(e){var s=r[e.p];if(!s)return;switch(e.k){
  case 'FT_M':s.ftm++;s.fta++;s.pts+=1;break;case 'FT_X':s.fta++;break;
  case 'P2_M':s.fgm++;s.fga++;s.pts+=2;break;case 'P2_X':s.fga++;break;
  case 'P3_M':s.fgm++;s.fga++;s.tpm++;s.tpa++;s.pts+=3;break;case 'P3_X':s.fga++;s.tpa++;break;
  case 'AST':s.ast++;break;case 'ORB':s.orb++;break;case 'DRB':s.drb++;break;case 'STL':s.stl++;break;
  case 'BLK':s.blk++;break;case 'TOV':s.tov++;break;case 'PF':s.pf++;break;case 'FD':s.fd++;break;}});
 return r;
}
function stats(m){var r=statMap(m);return m.players.map(function(p){return r[p.id]})}
function totals(rows){var t=blank({id:'tot',name:'Équipe'});rows.forEach(function(r){for(var k in t)if(typeof t[k]==='number')t[k]+=r[k]});return t}
function score(m){var us=0,op=0,byQ={};QS.forEach(function(q){byQ[q]=[0,0]});
 m.events.forEach(function(e){var t=T[e.k];if(!t)return;if(t.pts){us+=t.pts;byQ[e.q][0]+=t.pts}if(t.opp){op+=t.opp;byQ[e.q][1]+=t.opp}});
 return {us:us,op:op,byQ:byQ}}
function result(sc){return sc.us>sc.op?'Victoire':sc.us<sc.op?'Défaite':'Égalité'}
function quartersOf(m){return QS.filter(function(q){return q!=='OT'||m.q==='OT'||m.clock.OT<QLEN.OT||m.events.some(function(e){return e.q==='OT'})})}
function evShort(m,e){return (e.p?pName(m,e.p)+' · ':'')+T[e.k].l}
function evLabel(m,e){return e.q+' '+fmtClock(e.c*1000)+' · '+evShort(m,e)}
function bdg(k,small){var t=T[k];return '<span class="bdg '+(small?'s ':'')+t.c.split(' ')[0]+'">'+svg(t.ic)+'</span>'}
function cell(c,r){return c.f?c.f(r):r[c.k]}
function sortRows(rows){var k=UI.sort.k,d=UI.sort.d;if(!k||!d)return rows;var c=COLS.filter(function(x){return x.k===k})[0];
 var v=c.v||function(r){return r[k]};
 return rows.slice().sort(function(a,b){var x=v(a),y=v(b);if(typeof x==='string')return d===1?x.localeCompare(y):y.localeCompare(x);return d===1?(y-x):(x-y)})}
function analysis(rows){
 var ad=rows.filter(function(r){return r.fga>0}).sort(function(a,b){return (b.fgm/b.fga-a.fgm/a.fga)||(b.fga-a.fga)}).slice(0,3);
 var df=rows.map(function(r){return {r:r,d:r.stl+r.drb+r.blk}}).filter(function(x){return x.d>0}).sort(function(a,b){return (b.d-a.d)||(b.r.stl-a.r.stl)}).slice(0,3);
 var ft=rows.filter(function(r){return r.fta>0}).sort(function(a,b){return (b.ftm/b.fta-a.ftm/a.fta)||(b.fta-a.fta)}).slice(0,3);
 return [
  {t:'Top 3 Adresse (tirs à 2 et 3 pts)',l:ad.map(function(r){return [r.name,pct(r.fgm,r.fga)+' ('+r.fgm+'/'+r.fga+')']})},
  {t:'Top 3 Défense (interceptions + rebonds déf. + contres)',l:df.map(function(x){return [x.r.name,x.d+' (Int '+x.r.stl+', Reb D '+x.r.drb+', Contres '+x.r.blk+')']})},
  {t:'Top 3 Lancers francs',l:ft.map(function(r){return [r.name,pct(r.ftm,r.fta)+' ('+r.ftm+'/'+r.fta+')']})}
 ]}

/* ---------- sauvegarde ---------- */
var pend={},busy={};
function col(){return DB.collection('data/users/'+UID)}
function dbWrite(key,data){if(!DB)return;pend[key]=data;flush(key)}
function flush(key){
 if(busy[key]||pend[key]==null)return;busy[key]=true;var d=pend[key];pend[key]=null;
 var p;try{p=d==='DEL'?col().doc(key).delete():col().doc(key).set(d)}catch(e){p=Promise.reject(e)}
 p.then(function(){busy[key]=false;flush(key)},function(e){busy[key]=false;
  if(e&&e.code==='unavailable'){if(pend[key]==null)pend[key]=d;setTimeout(function(){flush(key)},1500+Math.random()*1000)}
  else flush(key)});
}
function save(){S.updatedAt=Date.now();lsSet(LS_KEY,S);clearTimeout(save.t);save.t=setTimeout(function(){dbWrite('current',{updatedAt:S.updatedAt,state:clone(S)})},1200)}
function upsertHist(m){var c=clone(m);c.kind='match';var i=-1;HIST.forEach(function(h,j){if(h.id===m.id)i=j});if(i>=0)HIST[i]=c;else HIST.push(c);lsSet(LS_HIST,HIST);dbWrite('m_'+m.id,c)}
function withTO(p,ms){return Promise.race([p,new Promise(function(_,r){setTimeout(function(){r({code:'timeout'})},ms||10000)})])}
function pullDb(){
 return withTO(col().doc('current').get()).then(function(c){
  var d=c.exists?c.data():null;
  if(d&&d.state&&(d.updatedAt||0)>(S.updatedAt||0)&&!running){
   S=clone(d.state);if(!S.prefs)S.prefs=defPrefs();lsSet(LS_KEY,S);
   if(!UI.touched){UI.screen=(S.match&&!S.match.ended)?'live':'setup';UI.setup=null}
  }else if(S.updatedAt&&(!d||(S.updatedAt>(d.updatedAt||0))))dbWrite('current',{updatedAt:S.updatedAt,state:clone(S)});
 }).catch(function(){}).then(function(){return withTO(col().where('kind','==','match').get())}).then(function(q){
  if(!q)return;var ids={},dbIds={};HIST.forEach(function(h){ids[h.id]=1});
  q.docs.forEach(function(d){var v=d.data();if(v&&v.id){dbIds[v.id]=1;if(!ids[v.id]){HIST.push(clone(v));ids[v.id]=1}}});
  HIST.forEach(function(h){if(!dbIds[h.id])dbWrite('m_'+h.id,h)});lsSet(LS_HIST,HIST);
 }).catch(function(){});
}
function initClaude(){
 var c=window.claude;if(!c||typeof c.use!=='function')return;INCLAUDE=true;
 Promise.all([c.use('db'),c.use('user'),c.use('downloads')]).then(function(a){
  DLS=a[2]||null;if(a[0]&&a[1])return Promise.resolve(a[1].id()).then(function(id){if(id){DB=a[0];UID=String(id)}});
 }).catch(function(){}).then(function(){if(DB)return pullDb()}).then(function(){render(true)});
}
function syncNote(){if(DB)return 'Sauvegarde : sur ton compte Claude et sur cet appareil.';if(INCLAUDE)return 'Sauvegarde sur cet appareil uniquement : connecte-toi à Claude pour sauvegarder aussi sur ton compte.';return 'Sauvegarde dans ce navigateur, sur cet appareil.'}

/* ---------- chrono ---------- */
function tickCore(){var m=S.match,now=Date.now(),dt=now-lastTs;lastTs=now;if(dt<=0)return;var rem=m.clock[m.q];if(dt>rem)dt=rem;m.clock[m.q]=rem-dt;
 if(!m.min)m.min={};m.slots.forEach(function(p){if(p)m.min[p]=(m.min[p]||0)+dt})}
function tick(){if(!running)return;tickCore();var m=S.match;
 if(m.clock[m.q]<=0){stopClock();toast('Fin du '+m.q);render();return}
 if(Date.now()-lastLs>5000){lastLs=Date.now();lsSet(LS_KEY,S)}paintClock()}
function startClock(){var m=S.match;if(m.clock[m.q]<=0){toast('Ce quart est terminé : choisis le suivant');return}
 running=true;lastTs=Date.now();timer=setInterval(tick,250);reqWake()}
function stopClock(){if(!running)return;tickCore();running=false;clearInterval(timer);timer=null;relWake();save()}
function paintClock(){var m=S.match,c=document.getElementById('clk');if(c)c.textContent=fmtClock(m.clock[m.q]);
 document.querySelectorAll('[data-min]').forEach(function(el){el.textContent=fmtMin(m.min[el.getAttribute('data-min')]||0)})}
function reqWake(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){wake=w},function(){})}catch(e){}}
function relWake(){try{if(wake)wake.release()}catch(e){}wake=null}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&running){reqWake();tick()}});

/* ---------- actions de match ---------- */
function addEv(k,p){var m=S.match;var e={i:uid(),q:m.q,c:Math.ceil(m.clock[m.q]/1000),k:k,p:p||null};m.events.push(e);
 UI.sugg=null;
 if(S.prefs.helper&&p){if(k==='P2_M'||k==='P3_M')UI.sugg={k:'AST',p:p};else if(k==='P2_X'||k==='P3_X')UI.sugg={k:'ORB',p:p};else if(k==='FD'&&m.phase==='att')UI.sugg={k:'AND1',p:p}}
 toast(evShort(m,e));save()}
function initSetup(){var p=S.prefs,n=p.n||9,names=[];for(var i=0;i<n;i++)names.push(p.names[i]||'');
 UI.setup={opp:'',home:true,n:n,names:names,start:[0,1,2,3,4].filter(function(i){return i<n})}}
function startMatch(){var st=UI.setup,players=[],clock={};
 for(var i=0;i<st.n;i++)players.push({id:'p'+i+'_'+uid(),name:(st.names[i]||'').trim()||('Joueur '+(i+1))});
 var slots=[null,null,null,null,null];st.start.filter(function(i){return i<st.n}).slice(0,5).forEach(function(i,j){slots[j]=players[i].id});
 QS.forEach(function(q){clock[q]=QLEN[q]});
 S.match={id:uid(),opp:st.opp.trim(),home:st.home,date:new Date().toISOString(),players:players,slots:slots,q:'Q1',clock:clock,phase:'att',events:[],min:{},ended:false};
 S.prefs.names=st.names.slice(0,st.n).map(function(s){return (s||'').trim()});S.prefs.n=st.n;
 UI.sel=null;UI.sugg=null;UI.sheet=null;UI.screen='live';UI.analysis=false;UI.sort={k:null,d:0};save();render()}
function startFlow(){var st=UI.setup;if(!st.opp.trim()){toast("Saisis le nom de l'équipe adverse");return}
 var m=S.match;
 var go=function(v){if(!v)return;if(v==='save'){m.ended=true;m.endedAt=new Date().toISOString();upsertHist(m)}if(running)stopClock();startMatch()};
 if(m&&!m.ended&&m.events.length){ask('Le match contre '+m.opp+" n'est pas enregistré dans l'historique.",[{l:'Enregistrer puis commencer',v:'save',c:'pri'},{l:'Commencer sans enregistrer',v:'drop',c:'red'},{l:'Annuler',v:0}]).then(go)}
 else go('drop')}
function endMatch(){ask("Terminer le match et l'enregistrer dans l'historique ?",[{l:'FIN DU MATCH',v:1,c:'red'},{l:'Annuler',v:0}]).then(function(v){
 if(!v)return;var m=S.match;if(running)stopClock();m.ended=true;m.endedAt=new Date().toISOString();upsertHist(m);save();toast("Match enregistré dans l'historique ✓");render()})}

/* ---------- PDF ---------- */
function exportPdf(m){
 var J=window.jspdf;if(!J||!J.jsPDF){UI.pdfMsg="Le module PDF n'est pas chargé : vérifie la connexion internet puis recharge la page.";render();return}
 UI.pdfMsg='Préparation du PDF…';UI.pdfUrl=null;render();
 try{
  var doc=new J.jsPDF({orientation:'landscape',unit:'mm',format:'a4'}),W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight();
  var sc=score(m),rows=stats(m),tot=totals(rows),qs=quartersOf(m),blue=[29,78,216];
  if(LOGO){try{var pr=doc.getImageProperties(LOGO),lh=24,lw=pr.width/pr.height*lh;if(lw>50){lw=50;lh=lw*pr.height/pr.width}doc.addImage(LOGO,'JPEG',W-12-lw,7,lw,lh)}catch(e){}}
  doc.setFont('helvetica','bold');doc.setFontSize(18);doc.text('CHAPONOST '+sc.us+' - '+sc.op+' '+m.opp.toUpperCase(),12,16);
  doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text((m.home?'Domicile':'Extérieur')+'   |   '+fmtDate(m.date)+'   |   '+result(sc),12,23);
  doc.autoTable({startY:29,margin:{left:12,right:W-12-120},head:[[''].concat(qs,['Total'])],
   body:[['Chaponost'].concat(qs.map(function(q){return sc.byQ[q][0]}),[sc.us]),[m.opp].concat(qs.map(function(q){return sc.byQ[q][1]}),[sc.op])],
   theme:'grid',styles:{fontSize:9,halign:'center',cellPadding:1.5},headStyles:{fillColor:blue},columnStyles:{0:{halign:'left',fontStyle:'bold'}}});
  doc.autoTable({startY:doc.lastAutoTable.finalY+6,margin:{left:12,right:12},head:[COLS.map(function(c){return c.l})],
   body:rows.map(function(r){return COLS.map(function(c){return String(cell(c,r))})}),foot:[COLS.map(function(c){return String(cell(c,tot))})],
   theme:'striped',styles:{fontSize:9,halign:'center',cellPadding:1.6},headStyles:{fillColor:blue},footStyles:{fillColor:[226,232,240],textColor:20,fontStyle:'bold'},columnStyles:{0:{halign:'left',fontStyle:'bold'}}});
  if(UI.analysis){var y=doc.lastAutoTable.finalY+9;if(y>H-45){doc.addPage();y=16}
   doc.setFont('helvetica','bold');doc.setFontSize(12);doc.text('Analyse',12,y);y+=2;var cw=(W-24-12)/3;
   analysis(rows).forEach(function(a,i){var x=12+i*(cw+6);doc.autoTable({startY:y,margin:{left:x,right:W-x-cw},head:[[a.t]],
    body:a.l.length?a.l.map(function(l,j){return [(j+1)+'. '+l[0]+' : '+l[1]]}):[['Pas assez de données']],theme:'plain',styles:{fontSize:9,cellPadding:1.5},headStyles:{fillColor:blue,textColor:255}})})}
  var blob=doc.output('blob'),fn='Match_Chaponost_vs_'+(m.opp.normalize?m.opp.normalize('NFD').replace(/[̀-ͯ]/g,''):m.opp).replace(/[^\w\-]+/g,'_')+'_'+String(m.date).slice(0,10)+'.pdf';
  deliver(blob,fn);
 }catch(e){UI.pdfMsg='Erreur pendant la création du PDF : '+(e&&e.message||e);render()}
}
function deliver(blob,fn){
 var viaShare=function(){try{if((navigator.maxTouchPoints||0)<2||!navigator.canShare||!navigator.share)return false;var f=new File([blob],fn,{type:'application/pdf'});if(!navigator.canShare({files:[f]}))return false;
  navigator.share({files:[f],title:fn}).then(function(){UI.pdfMsg='PDF partagé ✓';render()},function(e){if(e&&e.name==='AbortError'){UI.pdfMsg='Export annulé.';render()}else fallback()});return true}catch(e){return false}};
 var fallback=function(){var url=URL.createObjectURL(blob);UI.pdfUrl={url:url,fn:fn};
  try{var a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove()}catch(e){}
  UI.pdfMsg='Si le téléchargement ne démarre pas :';render()};
 if(DLS){DLS.save({filename:fn,data:blob}).then(function(){UI.pdfMsg='PDF enregistré ✓';render()},function(e){
  var c=e&&e.code;if(c==='declined'){UI.pdfMsg='Export annulé.';render()}else if(c==='rate_limited'){UI.pdfMsg='Une demande est déjà ouverte, réessaie dans un instant.';render()}else fallback()})}
 else if(!viaShare())fallback()}

/* ---------- sauvegarde / restauration dans un fichier ---------- */
function bkButtons(){return '<div class="btns"><button class="btn pri" data-a="backup">Sauvegarder</button><label class="btn bk">Restaurer<input type="file" id="bkf" hidden></label></div>'+
 '<div class="hint">« Sauvegarder » crée un fichier à ranger dans Fichiers. « Restaurer » le recharge, sans supprimer les matchs déjà présents.</div>'+(UI.bkMsg?'<p class="pmsg">'+esc(UI.bkMsg)+'</p>':'')}
function backup(){
 var d=new Date(),z=function(n){return String(n).padStart(2,'0')},live=S.match&&!S.match.ended?S.match:null;
 var fn='Sauvegarde_Stats_Chaponost_'+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'_'+z(d.getHours())+'h'+z(d.getMinutes())+'.json';
 var blob=new Blob([JSON.stringify({app:'chaponost-basket-stats',format:1,savedAt:d.toISOString(),history:HIST,match:live,prefs:S.prefs})],{type:'application/json'});
 var say=function(t){UI.bkMsg=t;render()};
 var down=function(){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},60000);say('Fichier de sauvegarde téléchargé : '+fn)};
 try{var f=new File([blob],fn,{type:'application/json'});
  if((navigator.maxTouchPoints||0)>1&&navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})){
   navigator.share({files:[f]}).then(function(){say('Sauvegarde transmise ✓ ('+HIST.length+' match(s) dans l\'historique)')},function(e){if(e&&e.name==='AbortError')say('Sauvegarde annulée.');else down()});return}
 }catch(e){}
 down()}
function goodMatch(m){var id=/^[\w-]{1,60}$/,ok=function(x){return typeof x==='string'&&id.test(x)};
 return !!(m&&ok(m.id)&&typeof m.opp==='string'&&typeof m.date==='string'&&m.clock&&QS.indexOf(m.q)>=0&&QS.every(function(q){return typeof m.clock[q]==='number'})&&
  Array.isArray(m.players)&&m.players.every(function(p){return p&&ok(p.id)})&&Array.isArray(m.slots)&&m.slots.every(function(p){return p===null||ok(p)})&&
  Array.isArray(m.events)&&m.events.every(function(e){return e&&T.hasOwnProperty(e.k)&&QS.indexOf(e.q)>=0&&typeof e.c==='number'&&(!e.p||ok(e.p))}))}
function restore(file){var fr=new FileReader(),say=function(t){UI.bkMsg=t;render()};
 fr.onerror=function(){say('Fichier illisible.')};
 fr.onload=function(){var d=null;try{d=JSON.parse(fr.result)}catch(e){}
  if(!d||d.app!=='chaponost-basket-stats'||!Array.isArray(d.history)){say("Ce fichier n'est pas une sauvegarde de l'app. Rien n'a été modifié.");return}
  var good=d.history.filter(goodMatch),bad=d.history.length-good.length,have={};HIST.forEach(function(h){have[h.id]=1});
  var add=good.filter(function(m){if(have[m.id])return false;have[m.id]=1;return true});
  var busyLive=S.match&&!S.match.ended,live=!busyLive&&goodMatch(d.match)&&!have[d.match.id]?d.match:null;
  if(!add.length&&!live){say('Rien à restaurer : tous les matchs de ce fichier sont déjà là.'+(bad?' '+bad+' match(s) illisible(s).':''));return}
  ask('Restaurer '+add.length+' match(s) dans l\'historique'+(live?' et le match en cours contre '+live.opp:'')+' ?',[{l:'Restaurer',v:1,c:'pri'},{l:'Annuler',v:0}]).then(function(v){
   if(!v)return;var next=HIST.concat(add);
   try{localStorage.setItem(LS_HIST,JSON.stringify(next))}catch(e){say("Mémoire de l'appareil pleine : rien n'a été restauré.");return}
   HIST=next;
   if(d.prefs&&Array.isArray(d.prefs.names)&&!(S.prefs.names||[]).some(Boolean)){S.prefs.names=d.prefs.names.map(function(n){return String(n||'')}).slice(0,20);S.prefs.n=Math.min(20,Math.max(1,parseInt(d.prefs.n,10)||9));UI.setup=null}
   if(live){S.match=live;UI.sel=null;UI.sugg=null}
   save();say('Restauration terminée ✓ '+add.length+' match(s) ajouté(s)'+(live?', match en cours repris':'')+(bad?', '+bad+' illisible(s) ignoré(s)':'')+'.')})};
 fr.readAsText(file)}

/* ---------- affichage ---------- */
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('show')},1500)}
function shake(){var c=$('.court');if(!c)return;c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}
function ask(msg,btns){return new Promise(function(res){UI.modal={msg:msg,btns:btns,res:res};renderModal()})}
function renderModal(){var el=$('#modal');if(!UI.modal){el.hidden=true;el.innerHTML='';return}el.hidden=false;
 el.innerHTML='<div class="mbox"><p>'+esc(UI.modal.msg)+'</p><div class="mbtns">'+UI.modal.btns.map(function(b,i){return '<button class="mb '+(b.c||'')+'" data-a="mbtn" data-i="'+i+'">'+esc(b.l)+'</button>'}).join('')+'</div></div>'}
function fc(pf){return pf>=5?'f5':pf>=4?'f4':''}

function renderSetup(){
 if(!UI.setup)initSetup();var st=UI.setup,m=S.match,h='<div class="setup"><div class="band big">CHAPONOST · Stats live V2</div>';
 if(m)h+='<button class="wide ghost" data-a="back">← Retour au match '+(m.ended?'terminé':'en cours')+' contre '+esc(m.opp)+'</button>';
 h+='<div class="lab">Affichage</div><div class="seg"><button class="'+(S.prefs.theme!=='dark'?'on':'')+'" data-a="thL">☀ Clair</button><button class="'+(S.prefs.theme==='dark'?'on':'')+'" data-a="thD">☾ Sombre</button></div>'+
  '<label class="lab" for="opp">Équipe adverse</label><input id="opp" class="inp" value="'+esc(st.opp)+'" placeholder="Nom de l\'adversaire" autocomplete="off">'+
  '<div class="seg"><button class="'+(st.home?'on':'')+'" data-a="home1">Domicile</button><button class="'+(!st.home?'on':'')+'" data-a="home0">Extérieur</button></div>'+
  '<div class="lab">Nombre de joueurs</div><div class="cnt"><button data-a="nminus">−</button><b>'+st.n+'</b><button data-a="nplus">+</button></div>'+
  '<div class="lab">Joueurs <small>· choisis les 5 de départ ('+st.start.length+'/5)</small></div><div class="plist">';
 for(var i=0;i<st.n;i++){var on=st.start.indexOf(i)>=0;
  h+='<div class="prow"><span class="num">'+(i+1)+'</span><input class="inp" data-sname="'+i+'" value="'+esc(st.names[i]||'')+'" placeholder="Joueur '+(i+1)+'"><button class="stb '+(on?'on':'')+'" data-a="starter" data-i="'+i+'">'+(on?'5 de départ ✓':'Banc')+'</button></div>'}
 h+='</div><div class="lab">Option</div><button class="opt" data-a="helper">'+(S.prefs.helper?'☑':'☐')+' Aide à la saisie : après un panier, propose la passe décisive ; après un tir raté, le rebond offensif ; après une faute provoquée, le panier marqué.</button>'+
  '<button class="wide go" data-a="start">Commencer le match</button><button class="wide ghost" data-a="hist">Historique et sauvegarde ('+HIST.length+')</button><p class="note">'+syncNote()+'</p></div>';
 $('#app').innerHTML=h}

function renderSugg(m){var g=UI.sugg;if(!g)return '';
 if(g.k==='AND1')return '<div class="sugg"><span>'+esc(pName(m,g.p))+' : panier marqué sur la faute ?</span><button data-a="sg" data-k="P2_M" data-p="'+g.p+'">+2</button><button data-a="sg" data-k="P3_M" data-p="'+g.p+'">+3</button><button data-a="sgx">✕</button></div>';
 var l=m.slots.filter(function(p){return p&&(g.k!=='AST'||p!==g.p)});if(!l.length)return '';
 return '<div class="sugg"><span>'+(g.k==='AST'?'Passe décisive de ?':'Rebond offensif ?')+'</span>'+l.map(function(p){return '<button data-a="sg" data-k="'+g.k+'" data-p="'+p+'">'+esc(pName(m,p))+'</button>'}).join('')+'<button data-a="sgx">✕</button></div>'}
function grid(keys,n){return '<div class="grid g'+n+'">'+keys.map(function(k){return k?'<button class="a '+T[k].c+'" data-a="ev" data-k="'+k+'">'+T[k].b+'</button>':'<span></span>'}).join('')+'</div>'}

function renderLive(){
 var m=S.match;if(!m){UI.screen='setup';return renderSetup()}
 var sc=score(m),st=statMap(m),tf=m.events.filter(function(e){return e.k==='PF'&&e.q===m.q}).length,onC=m.slots.filter(Boolean).length;
 var h='<div class="top"><button class="ib" data-a="home" title="Menu de départ" aria-label="Menu de départ">'+svg('home')+'</button><div class="band"><span>CHAPONOST</span><span class="sc">'+sc.us+' – '+sc.op+'</span><span>'+esc(m.opp.toUpperCase())+' · '+(m.home?'DOMICILE':'EXTÉRIEUR')+'</span></div><button class="ib" data-a="stats" title="Statistiques" aria-label="Statistiques">'+svg('chart')+'</button></div>'+
  '<div class="row2">'+QS.map(function(q){return '<button class="qb '+(m.q===q?'on':'')+'" data-a="q" data-q="'+q+'">'+q+'</button>'}).join('')+
  '<span class="clock" id="clk">'+fmtClock(m.clock[m.q])+'</span><button class="go '+(running?'stop':'')+'" data-a="clock">'+(running?'STOP':'START')+'</button>'+
  '<span class="tf '+(tf>=4?'hot':'')+'">Fautes d\'équipe '+m.q+' : <b>'+tf+'</b></span></div>'+
  '<div class="main"><div class="court">';
 m.slots.forEach(function(p){if(!p){h+='<button class="pl empty" data-a="subs">Place libre · touche pour faire entrer un joueur</button>';return}var s=st[p];
  h+='<button class="pl '+(UI.sel===p?'sel':'')+'" data-a="sel" data-p="'+p+'"><span class="nm">'+esc(pName(m,p))+'</span><span class="mt"><span class="'+fc(s.pf)+'">F '+s.pf+'</span><span>'+s.pts+' pts</span><span data-min="'+p+'">'+fmtMin(m.min[p]||0)+'</span></span></button>'});
 var last=m.events[m.events.length-1];
 h+='<div class="last"><button class="sb" data-a="undo" '+(last?'':'disabled')+'>↶ Annuler</button><button class="sb" data-a="subs">⇄ Changements'+(onC<5?' ('+onC+'/5)':'')+'</button></div></div>';
 h+='<div class="right"><div class="phase"><button class="att '+(m.phase==='att'?'on':'')+'" data-a="phase" data-v="att">ATTAQUE</button><button class="def '+(m.phase==='def'?'on':'')+'" data-a="phase" data-v="def">DÉFENSE</button></div>'+
  '<div class="who"><span>'+(UI.sel?'Joueur : <b>'+esc(pName(m,UI.sel))+'</b>':'Touche un joueur, puis l\'action')+'</span><span class="lt">'+(last?bdg(last.k,1)+'<span>'+esc(evLabel(m,last))+'</span>':'')+'</span></div>'+renderSugg(m)+
  (m.phase==='att'?grid(ATT,4):grid(DEF,3))+'</div></div>';
 $('#app').innerHTML=h}

function renderStats(){
 var hist=!!UI.statsId,m=hist?HIST.filter(function(x){return x.id===UI.statsId})[0]:S.match;if(!m)return '';
 var sc=score(m),rows=stats(m),tot=totals(rows),qs=quartersOf(m),srt=sortRows(rows),armed=UI.delArm==='h'+m.id;
 var h='<div class="shh"><button class="ib" data-a="close">'+(hist?'←':'✕')+'</button><b class="ttl">Statistiques</b><span style="width:46px"></span></div>'+
  '<div class="card"><div class="bigsc">CHAPONOST '+sc.us+' – '+sc.op+' '+esc(m.opp.toUpperCase())+'</div><div class="sub">'+(m.home?'Domicile':'Extérieur')+' · '+fmtDate(m.date)+' · <b>'+result(sc)+'</b>'+(m.ended?' · enregistré dans l\'historique ✓':' · match en cours')+'</div>'+
  '<div class="tw"><table class="st qt"><thead><tr><th></th>'+qs.map(function(q){return '<th>'+q+'</th>'}).join('')+'<th>Total</th></tr></thead><tbody>'+
  '<tr><td>Chaponost</td>'+qs.map(function(q){return '<td>'+sc.byQ[q][0]+'</td>'}).join('')+'<td><b>'+sc.us+'</b></td></tr>'+
  '<tr><td>'+esc(m.opp)+'</td>'+qs.map(function(q){return '<td>'+sc.byQ[q][1]+'</td>'}).join('')+'<td><b>'+sc.op+'</b></td></tr></tbody></table></div></div>'+
  '<div class="card"><div class="hint">Touche le titre d\'une colonne pour trier (du plus grand au plus petit, puis l\'inverse, puis sans tri).</div><div class="tw"><table class="st"><thead><tr>'+
  COLS.map(function(c){return '<th data-a="sort" data-k="'+c.k+'">'+c.l+(UI.sort.k===c.k?(UI.sort.d===1?' ▼':' ▲'):'')+'</th>'}).join('')+'</tr></thead><tbody>'+
  srt.map(function(r){return '<tr>'+COLS.map(function(c){return '<td>'+esc(cell(c,r))+'</td>'}).join('')+'</tr>'}).join('')+'</tbody><tfoot><tr>'+
  COLS.map(function(c){return '<td>'+esc(cell(c,tot))+'</td>'}).join('')+'</tr></tfoot></table></div></div>';
 if(UI.analysis)h+='<div class="card an">'+analysis(rows).map(function(a){return '<div><b>'+a.t+'</b><ol>'+(a.l.length?a.l.map(function(x){return '<li>'+esc(x[0])+' : '+esc(x[1])+'</li>'}).join(''):'<li class="muted">Pas assez de données</li>')+'</ol></div>'}).join('')+'</div>';
 h+='<div class="btns"><button class="btn" data-a="analyse">'+(UI.analysis?'Masquer l\'analyse (retirée du PDF)':'Générer l\'analyse')+'</button><button class="btn pri" data-a="pdf">Exporter en PDF</button></div>';
 if(UI.pdfMsg)h+='<p class="pmsg">'+esc(UI.pdfMsg)+(UI.pdfUrl?' <a href="'+UI.pdfUrl.url+'" download="'+esc(UI.pdfUrl.fn)+'" target="_blank" rel="noopener">appuie ici pour ouvrir le PDF</a>':'')+'</p>';
 if(!hist)h+='<div class="btns"><button class="btn red" data-a="end">FIN DU MATCH</button><button class="btn" data-a="hist">Historique</button><button class="btn" data-a="new">Nouveau match</button></div>';
 else h+='<div class="btns"><button class="btn '+(armed?'red':'')+'" data-a="hdel" data-id="'+m.id+'">'+(armed?'Confirmer la suppression':'Supprimer ce match')+'</button></div>';
 return h}
function renderHist(){
 var L=HIST.slice().sort(function(a,b){return String(b.date).localeCompare(String(a.date))});
 var h='<div class="shh"><button class="ib" data-a="close">✕</button><b class="ttl">Historique des matchs</b><span style="width:46px"></span></div>'+bkButtons();
 if(!L.length)h+='<div class="card muted">Aucun match enregistré. Dans les statistiques, appuie sur « FIN DU MATCH » pour enregistrer un match.</div>';
 L.forEach(function(m){var sc=score(m),armed=UI.delArm==='h'+m.id;h+='<div class="card hrow"><div><b>'+fmtDate(m.date)+' · Chaponost '+sc.us+' – '+sc.op+' '+esc(m.opp)+'</b><div class="sub">'+(m.home?'Domicile':'Extérieur')+' · '+result(sc)+'</div></div>'+
  '<div class="btns"><button class="btn" data-a="hview" data-id="'+m.id+'">Voir</button><button class="btn '+(armed?'red':'')+'" data-a="hdel" data-id="'+m.id+'">'+(armed?'Confirmer ?':'Supprimer')+'</button></div></div>'});
 return h}
function renderSubs(){
 var m=S.match,st=statMap(m),onC=m.slots.filter(Boolean).length;
 var onP=m.slots.filter(Boolean).map(function(id){return m.players.filter(function(p){return p.id===id})[0]}).filter(Boolean),bench=m.players.filter(function(p){return m.slots.indexOf(p.id)<0});
 var row=function(p,isOn){var s=st[p.id];return '<div class="srow '+(isOn&&UI.pendingIn?'pick':'')+'"><input class="nmi" data-pname="'+p.id+'" value="'+esc(p.name)+'" aria-label="Nom du joueur"><span class="mt"><span class="'+fc(s.pf)+'">F '+s.pf+'</span><span>'+s.pts+' pts</span><span data-min="'+p.id+'">'+fmtMin(m.min[p.id]||0)+'</span></span>'+
  (isOn?'<button class="tg on" data-a="subout" data-p="'+p.id+'">'+(UI.pendingIn?'Sortir':'Terrain')+'</button>':'<button class="tg '+(UI.pendingIn===p.id?'pend':'')+'" data-a="subin" data-p="'+p.id+'">Banc</button>')+'</div>'};
 var h='<div class="shh"><button class="ib" data-a="close">✓</button><b class="ttl">Changements · sur le terrain '+onC+'/5</b><span style="width:46px"></span></div>';
 if(UI.pendingIn)h+='<div class="sugg"><span>Qui sort pour <b>'+esc(pName(m,UI.pendingIn))+'</b> ? Touche « Sortir » sur un joueur du terrain.</span></div>';
 h+='<div class="hint">Touche « Banc » pour faire entrer un joueur, « Terrain » pour le sortir. Touche un nom pour le modifier.</div>'+
  '<div class="grp">Sur le terrain</div>'+(onP.map(function(p){return row(p,true)}).join('')||'<div class="muted">Personne</div>')+
  '<div class="grp">Banc</div>'+(bench.map(function(p){return row(p,false)}).join('')||'<div class="muted">Personne</div>')+
  '<div class="btns"><button class="btn" data-a="addp">+ Ajouter un joueur</button></div>';
 return h}
function renderSheet(){var el=$('#sheet'),h='';
 if(UI.sheet==='stats')h=renderStats();else if(UI.sheet==='hist')h=renderHist();else if(UI.sheet==='subs'&&S.match)h=renderSubs();
 if(!h){UI.sheet=null;el.hidden=true;el.innerHTML='';return}el.hidden=false;el.innerHTML='<div class="shin">'+h+'</div>'}
function render(soft){
 document.documentElement.setAttribute('data-theme',S.prefs.theme==='dark'?'dark':'light');
 var ae=document.activeElement,typing=soft&&ae&&ae.tagName==='INPUT';
 if(!typing||!$('#app').contains(ae)){if(UI.screen==='live'&&S.match)renderLive();else{UI.screen='setup';renderSetup()}}
 if(!typing||!$('#sheet').contains(ae))renderSheet();renderModal()}

/* ---------- événements ---------- */
function act(a,d){
 var m=S.match;UI.touched=true;
 switch(a){
 case 'home':UI.screen='setup';UI.setup=null;UI.sheet=null;break;
 case 'back':UI.screen='live';break;
 case 'stats':UI.sheet='stats';UI.statsId=null;UI.pdfMsg='';UI.pdfUrl=null;UI.delArm=null;break;
 case 'q':if(running)stopClock();m.q=d.q;UI.sugg=null;save();break;
 case 'clock':if(running)stopClock();else startClock();break;
 case 'phase':m.phase=d.v;UI.sugg=null;save();break;
 case 'sel':UI.sel=d.p;break;
 case 'ev':if(T[d.k].opp){addEv(d.k,null);break}
  if(!UI.sel||m.slots.indexOf(UI.sel)<0){UI.sel=null;toast("Touche d'abord un joueur");render();shake();return}
  addEv(d.k,UI.sel);break;
 case 'sg':addEv(d.k,d.p);break;
 case 'sgx':UI.sugg=null;break;
 case 'undo':var e=m.events.pop();if(e){toast('Annulé : '+evShort(m,e));UI.sugg=null;save()}break;
 case 'subs':UI.sheet='subs';UI.pendingIn=null;break;
 case 'subout':var io=m.slots.indexOf(d.p);if(io<0)break;if(UI.pendingIn){m.slots[io]=UI.pendingIn;UI.pendingIn=null}else m.slots[io]=null;if(UI.sel===d.p)UI.sel=null;UI.sugg=null;save();break;
 case 'subin':if(UI.pendingIn===d.p){UI.pendingIn=null;break}var ii=m.slots.indexOf(null);if(ii>=0){m.slots[ii]=d.p;save()}else UI.pendingIn=d.p;break;
 case 'addp':m.players.push({id:'p'+uid(),name:'Joueur '+(m.players.length+1)});save();break;
 case 'close':if(UI.sheet==='stats'&&UI.statsId){UI.sheet='hist';UI.statsId=null}else UI.sheet=null;UI.pendingIn=null;UI.delArm=null;break;
 case 'sort':UI.sort=UI.sort.k!==d.k?{k:d.k,d:1}:UI.sort.d===1?{k:d.k,d:-1}:{k:null,d:0};break;
 case 'analyse':UI.analysis=!UI.analysis;break;
 case 'pdf':exportPdf(UI.statsId?HIST.filter(function(x){return x.id===UI.statsId})[0]:m);return;
 case 'end':endMatch();return;
 case 'backup':backup();return;
 case 'hist':UI.bkMsg='';UI.sheet='hist';UI.statsId=null;UI.delArm=null;break;
 case 'hview':UI.sheet='stats';UI.statsId=d.id;UI.pdfMsg='';UI.pdfUrl=null;UI.delArm=null;break;
 case 'hdel':if(UI.delArm==='h'+d.id){HIST=HIST.filter(function(x){return x.id!==d.id});lsSet(LS_HIST,HIST);dbWrite('m_'+d.id,'DEL');UI.delArm=null;if(UI.statsId===d.id){UI.statsId=null;UI.sheet='hist'}toast('Match supprimé')}else UI.delArm='h'+d.id;break;
 case 'new':UI.sheet=null;UI.screen='setup';UI.setup=null;break;
 case 'thL':S.prefs.theme='light';save();break;
 case 'thD':S.prefs.theme='dark';save();break;
 case 'home1':UI.setup.home=true;break;
 case 'home0':UI.setup.home=false;break;
 case 'nminus':var s1=UI.setup;s1.n=Math.max(1,s1.n-1);s1.start=s1.start.filter(function(i){return i<s1.n});break;
 case 'nplus':var s2=UI.setup;s2.n=Math.min(20,s2.n+1);while(s2.names.length<s2.n)s2.names.push(S.prefs.names[s2.names.length]||'');if(s2.start.length<5&&s2.start.indexOf(s2.n-1)<0&&s2.n<=5)s2.start.push(s2.n-1);break;
 case 'starter':var s3=UI.setup,ix=+d.i,k=s3.start.indexOf(ix);if(k>=0)s3.start.splice(k,1);else if(s3.start.length<5)s3.start.push(ix);else{toast('Déjà 5 joueurs de départ');return}break;
 case 'helper':S.prefs.helper=!S.prefs.helper;UI.sugg=null;save();break;
 case 'start':startFlow();return;
 case 'mbtn':var md=UI.modal;UI.modal=null;renderModal();md.res(md.btns[+d.i].v);return;
 }
 render()}
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b||b.disabled)return;e.preventDefault();act(b.getAttribute('data-a'),b.dataset)});
document.addEventListener('input',function(e){var t=e.target;
 if(t.id==='opp'&&UI.setup)UI.setup.opp=t.value;
 else if(t.hasAttribute('data-sname')&&UI.setup)UI.setup.names[+t.getAttribute('data-sname')]=t.value;
 else if(t.hasAttribute('data-pname')&&S.match){var id=t.getAttribute('data-pname');S.match.players.forEach(function(p){if(p.id===id)p.name=t.value});save()}});

document.addEventListener('change',function(e){var t=e.target;if(t.id==='bkf'&&t.files&&t.files[0]){var f=t.files[0];t.value='';restore(f)}});

render();
initClaude();
})();
