/* Scoped Exclusiv Circle adapter: all existing customer routes remain unchanged. */
if(new URLSearchParams(location.search).get("set")==="exclusiv" && new URLSearchParams(location.search).get("fb")==="exec9"){
var ecScript=document.createElement("script");ecScript.src="https://protect-12.de/assets/p12-exclusiv-portal-v1.js";ecScript.defer=true;document.body.appendChild(ecScript);
}else{
/* Protect-12 Fragebogen-Engine v10 (Katalog v9): wie v9 plus Tabellentyp "tab".

   Antwort einer Tabelle = JSON-String eines Arrays von Zeilenobjekten unter answers[id].

   Storage-Key bleibt p12_fragebogen_v7, damit lokale Stände erhalten bleiben. */

(function(){

"use strict";

var CFG = window.P12_CONFIG || {};

try{var _p=new URLSearchParams(location.search);var _k=_p.get("k")||_p.get("kunde")||_p.get("code");if(_k&&!CFG.respondentId){CFG.respondentId=_k;}}catch(e){}

try{var _p2=new URLSearchParams(location.search);var _ku=_p2.get("ku");if(_ku){CFG.kundeId=_ku;}var _fb=_p2.get("fb");if(_fb&&CFG.catalogs&&CFG.catalogs[_fb]){CFG.catalogUrl=CFG.catalogs[_fb];}var _w=_p2.get("who");if(_w){CFG.who=_w;}}catch(e){}

// Standortvorbereitung: eigener Katalog und eigener Antwortbereich, nur mit neuem Link.

var IS_STANDORT8=false;

try{var _z8=new URLSearchParams(location.search);IS_STANDORT8=_z8.get("set")==="standort8"&&_z8.get("fb")==="exec9";

if(IS_STANDORT8){CFG.catalogUrl="https://protect-12.de/assets/p12-standort8-katalog-v1.json";CFG.who="Vorbereitung für acht Personen";}}catch(e){}

// Versionierter Gruppen- und Gemeinschaftsmodus, nur ueber expliziten neuen Link.
var IS_GROUP26=false,IS_COMMUNITY26=false;
try{var _c26=new URLSearchParams(location.search);IS_GROUP26=_c26.get("fb")==="exec9"&&_c26.get("set")==="gruppe2026";
IS_COMMUNITY26=IS_GROUP26||(_c26.get("fb")==="exec9"&&_c26.get("set")==="gemeinschaft2026");
if(IS_GROUP26){CFG.catalogUrl="https://protect-12.de/assets/p12-gruppe-katalog-v1.json";}}
catch(e){}
var catalogueMatch = /\/p12-exec-katalog-v([89])\.json(?:[?#]|$)/.exec(CFG.catalogUrl || "");
var catalogueVersion = catalogueMatch && !IS_COMMUNITY26 ? "exec" + catalogueMatch[1] : null;
var ROOT = document.getElementById("p12-fragebogen-root");

if(!ROOT){ console.warn("[P12] #p12-fragebogen-root fehlt"); return; }

var STORAGE_KEY = "p12_fragebogen_v7";

var CSS = "\n.p12{--navy:#1B2430;--rot:#D50000;--gruen:#1A9E5C;--gelb:#F0A500;--beige:#F7F5F1;--grau:#5A6472;--grauh:#9AA1AB;--linie:#E6E8EC;--shadow:#ECEDEF;\nfont-family:'Montserrat',system-ui,sans-serif;color:var(--navy);font-size:15px;line-height:1.55;background:var(--beige);display:block}\n.p12 *{box-sizing:border-box}\n.p12 .wrap{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:280px 1fr;gap:0;align-items:start}\n.p12 .head{background:var(--navy);color:#fff;display:flex;align-items:center;gap:18px;padding:14px 24px;border-radius:10px;margin-bottom:14px}\n.p12 .head .b1{font-weight:700;letter-spacing:.16em;font-size:15px}\n.p12 .head .b2{font-weight:300;letter-spacing:.2em;font-size:10px;color:var(--grauh);text-transform:uppercase}\n.p12 .head .sp{flex:1}\n.p12 .head .gp{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--grauh);text-align:right}\n.p12 .head .pz{font-weight:700;font-size:17px;text-align:right}\n.p12 nav{position:sticky;top:14px;align-self:start;padding:6px 14px 30px 0;max-height:90vh;overflow:auto}\n.p12 nav h3{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--grauh);margin:0 0 10px;font-weight:600}\n.p12 .ni{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:7px;cursor:pointer;margin-bottom:2px;border:1px solid transparent}\n.p12 .ni:hover{background:#fff;border-color:var(--linie)}\n.p12 .ni.active{background:#fff;border-color:var(--navy)}\n.p12 .ni .bd{width:30px;height:30px;flex:0 0 30px;border-radius:6px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700}\n.p12 .ni.done .bd{background:var(--gruen)} .p12 .ni.partial .bd{background:var(--gelb);color:var(--navy)}\n.p12 .ni .t{flex:1;min-width:0} .p12 .ni .tt{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .p12 .ni .tc{font-size:10px;color:var(--grauh)}\n.p12 main{padding:4px 6px 120px}\n.p12 .sh{border-left:4px solid var(--rot);padding:2px 0 2px 18px;margin:2px 0 8px}\n.p12 .sh .bg{display:inline-block;background:var(--navy);color:#fff;font-size:11px;font-weight:700;letter-spacing:.1em;padding:3px 10px;border-radius:4px;margin-bottom:8px}\n.p12 .sh h1{font-size:23px;font-weight:700;margin:2px 0 6px} .p12 .sh .in{color:var(--grau);font-size:14px;max-width:760px}\n.p12 .bw{height:6px;background:var(--linie);border-radius:4px;margin:16px 0 24px;overflow:hidden}.p12 .bar{height:100%;background:linear-gradient(90deg,var(--gruen),var(--gelb));width:0;transition:width .35s}\n.p12 .bh{margin:24px 0 4px;padding-bottom:6px;border-bottom:1px solid var(--linie);display:flex;align-items:baseline;gap:10px}.p12 .bh .nu{font-size:12px;font-weight:700;color:var(--rot)}.p12 .bh .tx{font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}\n.p12 .su{margin:18px 0 6px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--grauh)}\n.p12 .q{background:#fff;border:1px solid var(--linie);border-radius:10px;padding:15px 17px;margin:11px 0;box-shadow:0 1px 2px var(--shadow)}.p12 .q.an{border-left:3px solid var(--gruen)}\n.p12 .qh{display:flex;gap:10px;align-items:flex-start}.p12 .qid{font-size:10px;font-weight:700;color:var(--grauh);background:var(--beige);border:1px solid var(--linie);border-radius:4px;padding:2px 6px;margin-top:2px;white-space:nowrap}.p12 .qt{font-weight:600;font-size:15px;flex:1}.p12 .rq{color:var(--rot);margin-left:3px}.p12 .hi{font-size:12px;color:var(--grauh);margin:4px 0 0}.p12 .aw{margin-top:10px}\n.p12 input[type=text],.p12 input[type=number],.p12 textarea{font-family:inherit;font-size:14px;color:var(--navy);width:100%;max-width:520px;padding:9px 11px;border:1px solid #C9CFD8;border-radius:7px;background:#fff}\n.p12 textarea{min-height:74px;resize:vertical;max-width:680px}.p12 .nr{display:flex;align-items:center;gap:9px}.p12 .nr input{max-width:160px}.p12 .un{font-size:12px;font-weight:600;color:var(--grau)}\n.p12 .op{display:flex;flex-direction:column;gap:7px;max-width:560px}.p12 .o{display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid var(--linie);border-radius:8px;cursor:pointer;background:#fff}.p12 .o:hover{border-color:var(--grauh)}.p12 .o.sel{border-color:var(--navy);background:#fbfcfd;box-shadow:inset 0 0 0 1px var(--navy)}.p12 .o input{accent-color:var(--navy);width:16px;height:16px}\n.p12 .sc{max-width:560px}.p12 .scb{display:flex;gap:8px}.p12 .sb{flex:1;text-align:center;padding:12px 0;border:1px solid var(--linie);border-radius:8px;cursor:pointer;font-weight:700;background:#fff}.p12 .sb:hover{border-color:var(--grauh)}.p12 .sb.sel{background:var(--navy);color:#fff;border-color:var(--navy)}.p12 .sl{display:flex;justify-content:space-between;font-size:11px;color:var(--grauh);margin-top:6px}\n.p12 .foot{position:fixed;bottom:0;left:0;right:0;z-index:50;background:#fff;border-top:1px solid var(--linie);box-shadow:0 -3px 14px rgba(27,36,48,.07)}.p12 .fi{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:11px 24px}\n.p12 .ss{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--grau);min-width:200px}.p12 .dot{width:9px;height:9px;border-radius:50%;background:var(--grauh)}.p12 .dot.ok{background:var(--gruen)}.p12 .dot.sv{background:var(--gelb)}.p12 .fsp{flex:1}\n.p12 button.bt{font-family:inherit;font-weight:600;font-size:13px;padding:10px 16px;border-radius:8px;cursor:pointer;border:1px solid var(--navy);background:#fff;color:var(--navy)}.p12 button.bt:hover{background:var(--navy);color:#fff}.p12 button.bt.pr{background:var(--navy);color:#fff}.p12 button.bt.gh{border-color:var(--linie);color:var(--grau)}.p12 button.bt.sv{border-color:var(--navy);background:var(--navy);color:#fff}.p12 button.bt.sv:hover{background:#000}.p12 button.bt.sn{border-color:var(--gruen);color:var(--gruen)}.p12 button.bt.sn:hover{background:var(--gruen);color:#fff}.p12 button.bt:disabled{opacity:.4;cursor:not-allowed}\n.p12 .msec{display:none;margin:0 0 14px}.p12 .msec select{width:100%;font-family:inherit;font-size:15px;padding:12px 14px;border:1px solid #C9CFD8;border-radius:8px;background:#fff;color:var(--navy);font-weight:600}@media(max-width:880px){.p12 .wrap{grid-template-columns:1fr}.p12 nav{display:none}.p12 .msec{display:block}.p12 .head{padding:12px 16px;border-radius:8px}.p12 .head .gp{font-size:9px}.p12 .head .pz{font-size:14px}.p12 main{padding:2px 0 140px}.p12 .sh h1{font-size:20px}.p12 .q{padding:14px}.p12 input[type=text],.p12 input[type=number],.p12 textarea{max-width:100%}.p12 .op,.p12 .sc{max-width:100%}.p12 .o{padding:12px 14px}.p12 .scb{flex-wrap:wrap}.p12 .sb{min-width:56px}.p12 .fi{flex-wrap:wrap;gap:8px;padding:9px 12px}.p12 .ss{order:-1;flex:1 0 100%;min-width:0;font-size:11px}.p12 button.bt{flex:1 1 auto;padding:11px 10px;font-size:13px;min-height:44px}}@media(max-width:480px){.p12 .head .gp,.p12 .head .pz{display:none}.p12 button.bt{font-size:12px;padding:10px 6px}}\n.p12 button.bt.sn.rdy{box-shadow:0 0 0 0 rgba(26,158,92,.5);animation:p12pulse 1.9s infinite}@keyframes p12pulse{0%{box-shadow:0 0 0 0 rgba(26,158,92,.45)}70%{box-shadow:0 0 0 12px rgba(26,158,92,0)}100%{box-shadow:0 0 0 0 rgba(26,158,92,0)}}\n.p12 .nag{font-size:12px;color:var(--gruen);font-weight:600;margin-right:4px;white-space:nowrap}@media(max-width:880px){.p12 .nag{flex:1 0 100%;order:-1;text-align:center;margin:0 0 2px}}\n.p12 .wrap>main,.p12 main,.p12 .q,.p12 .aw{min-width:0;max-width:100%}\n.p12 .tw{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%;margin-top:4px;border:1px solid var(--linie);border-radius:8px;background:#fff}\n.p12 table.tt{border-collapse:collapse;font-size:12px;min-width:100%}\n.p12 table.tt th{background:var(--navy);color:#fff;font-weight:600;font-size:11px;text-align:left;padding:7px 8px;white-space:nowrap;vertical-align:top}\n.p12 table.tt th .tu{display:block;font-weight:400;font-size:10px;color:var(--grauh);letter-spacing:.06em}.p12 table.tt th .th2{display:block;font-weight:400;font-size:10px;color:var(--grauh);white-space:normal;max-width:170px}\n.p12 table.tt td{border-top:1px solid var(--linie);padding:4px 5px;vertical-align:middle;white-space:nowrap}.p12 table.tt td.tf{font-weight:600;font-size:12px;background:var(--beige);color:var(--navy);padding:6px 10px}\n.p12 table.tt td input,.p12 table.tt td select{font-family:inherit;font-size:13px;color:var(--navy);width:130px;max-width:140px;min-width:70px;padding:7px 8px;border:1px solid #C9CFD8;border-radius:6px;background:#fff}.p12 table.tt td input[type=number]{width:92px}.p12 table.tt td select{width:140px}\n.p12 table.tt .tu2{font-size:10px;font-weight:600;color:var(--grau);margin-left:4px}.p12 table.tt td.tx{width:34px;text-align:center}\n.p12 .tdel{border:1px solid var(--linie);background:#fff;color:var(--grau);border-radius:6px;width:30px;height:30px;cursor:pointer;font-size:16px;line-height:1}.p12 .tdel:hover{border-color:var(--rot);color:var(--rot)}.p12 button.bt.tadd{margin-top:8px;font-size:12px;padding:8px 12px}\n@media(max-width:880px){.p12 .tw{margin:4px 0 0}.p12 table.tt td input,.p12 table.tt td select{min-height:44px}.p12 .tdel{width:44px;height:44px}.p12 button.bt.tadd{min-height:44px;flex:0 0 auto}}\n.p12 .ovl{position:fixed;inset:0;background:rgba(27,36,48,.58);display:flex;align-items:center;justify-content:center;z-index:100;padding:20px}.p12 .ovl .cd{background:#fff;border-radius:14px;max-width:470px;width:100%;padding:32px 28px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.32)}.p12 .ovl .ic{width:64px;height:64px;border-radius:50%;background:var(--gruen);color:#fff;font-size:34px;line-height:64px;margin:0 auto 16px}.p12 .ovl h2{margin:0 0 10px;font-size:21px;color:var(--navy);font-weight:700}.p12 .ovl p{color:var(--grau);font-size:14px;margin:0 0 22px;line-height:1.65}.p12 .ovl button{font-family:inherit;font-weight:600;font-size:14px;padding:11px 24px;border-radius:8px;border:1px solid var(--navy);background:var(--navy);color:#fff;cursor:pointer}.p12 .ovl button:hover{background:#000}\n";

if(IS_STANDORT8){CSS=CSS.replace(/&mdash;/g,",");}

var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);

if(!document.querySelector('meta[name="viewport"]')){var _mv=document.createElement("meta");_mv.name="viewport";_mv.content="width=device-width, initial-scale=1";document.head.appendChild(_mv);}

// Montserrat laden, falls nicht vorhanden

if(!document.querySelector('link[href*="Montserrat"]')){var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap";document.head.appendChild(l);}



var DATA=[], answers={}, current=0, Q_ALL=[], Q_TOTAL=0, TAB_BY_ID={};

var baseCatalog=[], extraSections=[], srvT=null, serverLoaded=false, dirty=false, autoTimer=null;

function esc(t){return (t==null?"":String(t)).replace(/[&<>"]/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]);});}

function isQ(i){return i&&(i.type==="q"||i.type==="tab");}

function isFilled(v){if(v===undefined||v===null)return false;var s=String(v).trim();if(s==="")return false;

 if(s.charAt(0)==="["){try{var a=JSON.parse(s);if(Array.isArray(a)){for(var i=0;i<a.length;i++){var r=a[i];if(r&&typeof r==="object"){for(var k in r){if(r[k]!==null&&r[k]!==undefined&&String(r[k]).trim()!=="")return true;}}}return false;}}catch(e){}}

 return true;}

function applies(q) {
 if (catalogueVersion !== "exec9" || !q.id.startsWith("M08.B11.")) return true;
 var status = answers["M08.B10.Q1"];
 return status === "Ja, im eigenen Eigentum" || status === "Ja, verlässlich nutzbar (Familie, Freunde)";
}

function singleChoice(q) {
 return catalogueVersion === "exec9" && q.id === "M08.B10.Q1";
}

function invalidOptions(q) {
 if (!q.options || !q.options.length || !isFilled(answers[q.id])) return false;
 var vals = String(answers[q.id]).split(";").map(function (v) { return v.trim(); });
 return vals.some(function (v) { return q.options.indexOf(v) < 0; }) ||
        (singleChoice(q) && vals.length !== 1) ||
        (vals.indexOf("Ja") >= 0 && vals.indexOf("Nein") >= 0);
}

function answered(q) {
 return isFilled(answers[q.id]) && (!catalogueVersion || !invalidOptions(q));
}

function activeQuestions(items) { return items.filter(function (q) { return isQ(q) && applies(q); }); }
function submissionIssues() {
 return activeQuestions(Q_ALL).filter(function (q) {
   return (q.must && !answered(q)) || (catalogueVersion && invalidOptions(q));
 });
}
function answeredCount(){return activeQuestions(Q_ALL).filter(answered).length;}

function storeKey(){return STORAGE_KEY+(CFG.respondentId?(":"+CFG.respondentId):"");}

function save(flash){try{localStorage.setItem(storeKey(),JSON.stringify({answers:answers,current:current,ts:Date.now()}));if(flash)flashSaved();}catch(e){setState("err","Speichern nicht moeglich");}}

function load(){try{var raw=localStorage.getItem(storeKey());if(!raw)return false;var o=JSON.parse(raw);answers=o.answers||{};current=o.current||0;return Object.keys(answers).length>0;}catch(e){return false;}}

var EL={};

function setState(kind,txt){if(!EL.dot)return;EL.dot.className="dot"+(kind==="ok"?" ok":kind==="save"?" sv":"");EL.stx.textContent=txt;}

var flashT=null;function flashSaved(){setState("save","Speichere…");clearTimeout(flashT);flashT=setTimeout(function(){setState("ok","Automatisch gespeichert "+new Date().toLocaleTimeString("de-DE"));},250);}

function secCounts(s){var qs=activeQuestions(s.items);return{done:qs.filter(answered).length,total:qs.length};}

function shell(){

 ROOT.className="p12";

 var _sub=CFG.who?decodeURIComponent(CFG.who):"Krisenvorsorge-Analyse";

 ROOT.innerHTML=''+

 '<div class="head"><div><div class="b1">PROTECT&middot;12</div><div class="b2">'+esc(_sub)+'</div></div><div class="sp"></div>'+

 '<div><div class="gp">Fortschritt gesamt</div><div class="pz"><span id="p12pct">0</span>% &middot; <span id="p12ac">0</span>/<span id="p12total">'+Q_TOTAL+'</span></div></div></div>'+

 '<div class="msec"><select id="p12sec" aria-label="Abschnitt w&auml;hlen"></select></div><div class="wrap"><nav><h3>Bereiche</h3><div id="p12nav"></div></nav><main id="p12main"></main></div>'+

 '<div class="foot"><div class="fi"><div class="ss"><span class="dot" id="p12dot"></span><span id="p12stx">Bereit</span></div>'+

 '<div class="fsp"></div><button class="bt sv" id="p12save">Speichern</button>'+

 '<button class="bt" id="p12prev">&larr; Zur&uuml;ck</button><button class="bt pr" id="p12next">Weiter &rarr;</button>'+

 '<span class="nag" id="p12nag" style="display:none">Fast geschafft &mdash; jetzt abschlie&szlig;en:</span><button class="bt sn" id="p12send" style="display:none">An Protect&middot;12 absenden</button></div></div>';

 if(IS_COMMUNITY26){var _notice=document.createElement("p");_notice.style.cssText="padding:14px 18px;background:#fff;border-left:4px solid #D50000;border-radius:6px;line-height:1.6";_notice.textContent="Bitte in mehreren Etappen bearbeiten. Unbekannt, nicht zutreffend und im persönlichen Gespräch sind zulässige Angaben. Persönliche Zusatzfragen sind freiwillig. Keine Bewertung anderer Personen erfinden. Der Bogen dient der Planung, nicht einer Diagnose oder Aufnahmeentscheidung. Speichern sichert Ihren Zwischenstand; Stand übermitteln gibt ihn zur Prüfung weiter, auch wenn noch Punkte offen sind.";ROOT.insertBefore(_notice,ROOT.children[1]);document.getElementById("p12nag").textContent="Auch offene Punkte dürfen bleiben:";document.getElementById("p12send").textContent="Stand übermitteln";}
 EL.dot=document.getElementById("p12dot");EL.stx=document.getElementById("p12stx");

 document.getElementById("p12prev").onclick=function(){if(current>0){current--;renderAll();window.scrollTo({top:0,behavior:"smooth"});saveRemote();}};

 document.getElementById("p12next").onclick=function(){if(current<DATA.length-1){current++;renderAll();window.scrollTo({top:0,behavior:"smooth"});save();saveRemote();}else submitAll();};

 var _sv=document.getElementById("p12save"); if(_sv)_sv.onclick=function(){ saveRemote(true); };

 document.getElementById("p12send").onclick=submitAll;

}

function renderNav(){var sel=document.getElementById("p12sec");if(sel){sel.innerHTML=DATA.map(function(s,idx){var c=secCounts(s);return '<option value="'+idx+'"'+(idx===current?" selected":"")+'>'+esc(s.title)+' ('+c.done+'/'+c.total+')</option>';}).join("");sel.onchange=function(){current=parseInt(sel.value,10)||0;renderAll();window.scrollTo({top:0,behavior:"smooth"});saveRemote();};}var w=document.getElementById("p12nav");w.innerHTML="";DATA.forEach(function(s,idx){var c=secCounts(s);var cls=c.done===0?"":(c.done>=c.total?"done":"partial");var el=document.createElement("div");el.className="ni "+cls+(idx===current?" active":"");el.innerHTML='<div class="bd">'+esc(s.badge)+'</div><div class="t"><div class="tt">'+esc(s.title)+'</div><div class="tc">'+c.done+'/'+c.total+' beantwortet</div></div>';el.onclick=function(){current=idx;renderAll();window.scrollTo({top:0,behavior:"smooth"});saveRemote();};w.appendChild(el);});}

function inputFor(q){var id=q.id,val=answers[id];

 if(q.scale){var h='<div class="sc"><div class="scb">';for(var n=1;n<=5;n++){h+='<div class="sb'+(String(val)===String(n)?" sel":"")+'" data-q="'+id+'" data-val="'+n+'">'+n+'</div>';}h+='</div><div class="sl"><span>'+esc(q.scale.lo)+'</span><span>'+esc(q.scale.hi)+'</span></div></div>';return h;}

 if(q.options&&q.options.length){var isM=!singleChoice(q);var cur=isM?String(val==null?"":val).split("; ").filter(Boolean):null;var o2='<div class="op">';q.options.forEach(function(o){var sel=isM?(cur.indexOf(o)>=0):(String(val)===String(o));o2+='<label class="o'+(sel?" sel":"")+'"><input type="'+(isM?"checkbox":"radio")+'" name="'+id+'" value="'+esc(o)+'"'+(sel?" checked":"")+' '+(isM?"data-qm":"data-q")+'="'+id+'"><span>'+esc(o)+'</span></label>';});o2+='</div>';return o2;}

 if(q.unit&&(q.textlines||0)>1){return '<textarea data-q="'+id+'" rows="'+q.textlines+'">'+(val!=null?esc(val):"")+'</textarea><div class="un" style="margin-top:4px">Einheit: '+esc(q.unit)+'</div>';}

 if(q.unit){return '<div class="nr"><input type="number" data-q="'+id+'" value="'+(val!=null?esc(val):"")+'" inputmode="decimal"><span class="un">'+esc(q.unit)+'</span></div>';}

 if((q.textlines||0)>1){return '<textarea data-q="'+id+'" rows="'+(q.textlines||3)+'">'+(val!=null?esc(val):"")+'</textarea>';}

 return '<input type="text" data-q="'+id+'" value="'+(val!=null?esc(val):"")+'">';}

function renderSection(){var s=DATA[current],c=document.getElementById("p12main");

 var h='<div class="sh"><span class="bg">'+esc(s.badge)+'</span><h1>'+esc(s.title)+'</h1>'+(s.intro?'<div class="in">'+esc(s.intro)+'</div>':'')+'</div>';

 var cc=secCounts(s),pc=cc.total?Math.round(cc.done/cc.total*100):0;h+='<div class="bw"><div class="bar" style="width:'+pc+'%"></div></div>';

 s.items.forEach(function(it){if(it.type==="block"){h+='<div class="bh">'+(it.num?'<span class="nu">'+esc(it.num)+'</span>':'')+'<span class="tx">'+esc(it.title)+'</span></div>';}

  else if(it.type==="sub"){h+='<div class="su">'+esc(it.title)+'</div>';}

  else if(isQ(it)&&applies(it)){var an=answered(it);h+='<div class="q'+(an?" an":"")+'" id="p12q_'+it.id+'"><div class="qh"><span class="qid">'+esc(it.id)+'</span><span class="qt">'+esc(it.frage)+(it.must?'<span class="rq">*</span>':'')+'</span></div>';var hint=(it.hints&&it.hints.length?it.hints.join(" · "):"");if(it.info){hint=hint?hint+" · "+it.info:it.info;}if(catalogueVersion&&invalidOptions(it)){hint="Bitte diese Auswahl korrigieren. "+hint;}if(hint)h+='<div class="hi">'+esc(hint)+'</div>';h+='<div class="aw">'+(it.type==="tab"?tabHtml(it):inputFor(it))+'</div></div>';}});

 c.innerHTML=h;bindInputs();bindTabs();document.getElementById("p12prev").disabled=current===0;document.getElementById("p12next").innerHTML=current===DATA.length-1?"Fertig":"Weiter &rarr;";}

/* ---------- Tabellen (type tab) ---------- */

function tabKey0(t){return t.spalten[0].key;}

function tabRows(t){var raw=answers[t.id],rows=[],hasRaw=false;

 if(typeof raw==="string"&&raw.charAt(0)==="["){hasRaw=true;try{var a=JSON.parse(raw);if(Array.isArray(a))rows=a.filter(function(r){return r&&typeof r==="object";});}catch(e){rows=[];}}

 var k0=tabKey0(t);

 if(t.zeilen_fest){return t.zeilen_fest.map(function(lab){var f=null;for(var i=0;i<rows.length;i++){if(String(rows[i][k0])===lab){f=rows[i];break;}}var r={};if(f){for(var k in f)r[k]=f[k];}r[k0]=lab;return r;});}

 if(!hasRaw&&!rows.length&&t.vorlagen&&t.vorlagen.length){rows=t.vorlagen.map(function(v){var r={};r[k0]=v;return r;});}

 return rows;}

function rowUnit(t,s,r){if(!s.unit_je_zeile)return s.unit||"";var v=r[tabKey0(t)];return (v&&s.unit_je_zeile[v])||"";}

function tabRowHtml(t,r){var fixed=!!t.zeilen_fest,k0=tabKey0(t),h='';

 t.spalten.forEach(function(s,j){var v=r[s.key];v=(v==null?"":String(v));

  if(fixed&&j===0){h+='<td class="tf">'+esc(v)+'<input type="hidden" data-k="'+esc(s.key)+'" value="'+esc(v)+'"></td>';return;}

  h+='<td>';

  if(s.typ==="option"){h+='<select data-k="'+esc(s.key)+'"><option value=""></option>';(s.options||[]).forEach(function(o){h+='<option value="'+esc(o)+'"'+(o===v?' selected':'')+'>'+esc(o)+'</option>';});h+='</select>';}

  else if(s.typ==="zahl"){h+='<input type="number" inputmode="decimal" step="any" data-k="'+esc(s.key)+'" value="'+esc(v)+'">'+(s.unit_je_zeile?'<span class="tu2" data-uk="'+esc(s.key)+'">'+esc(rowUnit(t,s,r))+'</span>':'');}

  else{h+='<input type="text" data-k="'+esc(s.key)+'" value="'+esc(v)+'"'+(s.hint?' placeholder="'+esc(s.hint)+'"':'')+'>';}

  h+='</td>';});

 if(!fixed)h+='<td class="tx"><button type="button" class="tdel" data-tdel="1" title="Zeile l&ouml;schen" aria-label="Zeile l&ouml;schen">&times;</button></td>';

 return h;}

function tabHtml(t){if(!t.spalten||!t.spalten.length)return '<div class="hi">Tabellendefinition fehlt.</div>';var rows=tabRows(t),fixed=!!t.zeilen_fest,max=t.zeilen_max||20;var h='<div class="tw"><table class="tt" data-tab="'+esc(t.id)+'"><thead><tr>';

 t.spalten.forEach(function(s){var u=s.unit||"";if(!u&&s.unit_je_zeile){var us=[];for(var k in s.unit_je_zeile){if(s.unit_je_zeile[k]&&us.indexOf(s.unit_je_zeile[k])<0)us.push(s.unit_je_zeile[k]);}u=us.join(" / ");}

  h+='<th>'+esc(s.label)+(u?'<span class="tu">'+esc(u)+'</span>':'')+(s.hint&&s.typ!=="text"?'<span class="th2">'+esc(s.hint)+'</span>':'')+'</th>';});

 if(!fixed)h+='<th class="tx"></th>';h+='</tr></thead><tbody>';

 rows.forEach(function(r){h+='<tr>'+tabRowHtml(t,r)+'</tr>';});

 h+='</tbody></table></div>';

 if(!fixed)h+='<button type="button" class="bt tadd" data-tadd="'+esc(t.id)+'"'+(rows.length>=max?' disabled':'')+'>+ Zeile hinzuf&uuml;gen</button>';

 return h;}

function collectTab(t,tbl){var fixed=!!t.zeilen_fest,k0=tabKey0(t),rows=[];

 tbl.querySelectorAll("tbody tr").forEach(function(tr){var r={},n=0,keys=[];tr.querySelectorAll("[data-k]").forEach(function(el){var v=String(el.value==null?"":el.value).trim();if(v!=="")r[el.getAttribute("data-k")]=v;});

  for(var k in r){if(!(fixed&&k===k0)){n++;keys.push(k);}}

  if(n===0)return;

  if(!fixed&&n===1&&keys[0]===k0&&t.vorlagen&&t.vorlagen.indexOf(r[k0])>=0)return;

  rows.push(r);});

 setAns(t.id,rows.length?JSON.stringify(rows):"",true);}

function updateRowUnits(tr,t){var r={};tr.querySelectorAll("[data-k]").forEach(function(el){r[el.getAttribute("data-k")]=el.value;});t.spalten.forEach(function(s){if(!s.unit_je_zeile)return;var sp=tr.querySelector('[data-uk="'+s.key+'"]');if(sp)sp.textContent=rowUnit(t,s,r);});}

function refreshAdd(t,tbl){var b=ROOT.querySelector('[data-tadd="'+t.id+'"]');if(b)b.disabled=tbl.querySelectorAll("tbody tr").length>=(t.zeilen_max||20);}

function bindRow(tr,t,tbl){tr.querySelectorAll("input,select").forEach(function(el){if(el.type==="hidden")return;var fn=function(){updateRowUnits(tr,t);collectTab(t,tbl);};if(el.tagName==="SELECT"){el.onchange=fn;}else{el.oninput=fn;}});

 var d=tr.querySelector("[data-tdel]");if(d)d.onclick=function(){tr.parentNode.removeChild(tr);collectTab(t,tbl);refreshAdd(t,tbl);};}

function bindTabs(){ROOT.querySelectorAll('table[data-tab]').forEach(function(tbl){var t=TAB_BY_ID[tbl.getAttribute("data-tab")];if(!t)return;tbl.querySelectorAll("tbody tr").forEach(function(tr){bindRow(tr,t,tbl);});});

 ROOT.querySelectorAll('[data-tadd]').forEach(function(b){b.onclick=function(){var t=TAB_BY_ID[b.getAttribute("data-tadd")];if(!t)return;var tbl=ROOT.querySelector('table[data-tab="'+t.id+'"]');var tb=tbl.querySelector("tbody");if(tb.children.length>=(t.zeilen_max||20))return;var tr=document.createElement("tr");tr.innerHTML=tabRowHtml(t,{});tb.appendChild(tr);bindRow(tr,t,tbl);refreshAdd(t,tbl);var f=tr.querySelector("input,select");if(f)f.focus();};});}

function bindInputs(){ROOT.querySelectorAll('[data-qm]').forEach(function(el){el.onchange=function(){var id=el.getAttribute("data-qm");var ch=[];ROOT.querySelectorAll('input[data-qm="'+id+'"]').forEach(function(x){if(x.checked)ch.push(x.value);});setAns(id,ch.join("; "));};});ROOT.querySelectorAll('[data-q]').forEach(function(el){if(el.className.indexOf("sb")>-1){el.onclick=function(){setAns(el.getAttribute("data-q"),el.getAttribute("data-val"));};}else if(el.tagName==="INPUT"&&el.type==="radio"){el.onchange=function(){if(el.checked)setAns(el.getAttribute("data-q"),el.value);};}else{el.oninput=function(){setAns(el.getAttribute("data-q"),el.value,true);};}});}

var typeT=null;function setAns(id,val,debounce){answers[id]=val;dirty=true;var card=document.getElementById("p12q_"+id);if(card){if(isFilled(val))card.className="q an";else card.className="q";card.querySelectorAll(".sb").forEach(function(b){if(String(b.getAttribute("data-val"))===String(val))b.classList.add("sel");else b.classList.remove("sel");});card.querySelectorAll(".o").forEach(function(l){var inp=l.querySelector("input");if(!inp)return;var on=inp.type==="checkbox"?(String(val).split("; ").indexOf(inp.value)>=0):(inp.value===val);if(on)l.classList.add("sel");else l.classList.remove("sel");});}if(id==="M08.B10.Q1"&&catalogueVersion==="exec9")renderSection();updateProgress();renderNav();if(debounce){clearTimeout(typeT);typeT=setTimeout(function(){save(true);},400);}else save(true);}

function updateProgress(){var a=answeredCount(), total=activeQuestions(Q_ALL).length;var ac=document.getElementById("p12ac");if(ac)ac.textContent=a;var n=document.getElementById("p12total");if(n)n.textContent=total;var pct=document.getElementById("p12pct");if(pct)pct.textContent=total?Math.round(a/total*100):0;var s=DATA[current],cc=secCounts(s),pc=cc.total?Math.round(cc.done/cc.total*100):0;var bar=ROOT.querySelector(".bar");if(bar)bar.style.width=pc+"%";updateSubmitVis();}

function renderAll(){renderNav();renderSection();updateProgress();}

function submitBody(final) {
 var data = Object.assign({}, answers);
 if (final) {
  Q_ALL.forEach(function (q) { if (!applies(q)) delete data[q.id]; });
 }
 if (catalogueVersion) data._p12_katalog = catalogueVersion;
 return {respondentId:CFG.respondentId||null,kundeId:CFG.kundeId||CFG.respondentId||null,
         gespeichert:new Date().toISOString(), beantwortet:answeredCount(),
         gesamt:activeQuestions(Q_ALL).length, antwortenJson:JSON.stringify(data)};
}

function submitReady() {
 var total = activeQuestions(Q_ALL).length;
 if (IS_COMMUNITY26) return total > 0 && answeredCount() > 0;
 return total > 0 && answeredCount()/total >= 0.9 && (!catalogueVersion || !submissionIssues().length);
}

function submitUrlGet(){return CFG.submitUrl||"https://hook.eu2.make.com/0ybnwoowc1b4o5mf2kwvx6s4oc62l87t";}

function updateSubmitVis(){var b=document.getElementById("p12send"),n=document.getElementById("p12nag");if(!b)return;if(b.getAttribute("data-done")==="1")return;if(submitReady()){b.style.display="";b.classList.add("rdy");if(n)n.style.display="";}else{b.style.display="none";b.classList.remove("rdy");if(n)n.style.display="none";}}

function showDone(){var vn="";try{var p=new URLSearchParams(location.search);vn=p.get("vn")||"";}catch(e){}var hi=vn?("Vielen Dank, "+esc(vn)+"!"):"Vielen Dank!";var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="cd"><div class="ic">&#10003;</div><h2>'+hi+'</h2><p>Ihr Fragebogen ist bei Protect&middot;12 eingegangen. Wir pr&uuml;fen Ihre Angaben sorgf&auml;ltig und melden uns pers&ouml;nlich bei Ihnen. Sie k&ouml;nnen dieses Fenster nun schlie&szlig;en.</p><button id="p12ovlx">Schlie&szlig;en</button></div>';ROOT.appendChild(o);var x=document.getElementById("p12ovlx");if(x)x.onclick=function(){o.remove();};}

function submitAll(){

 if(!submitReady()){alert(catalogueVersion&&submissionIssues().length?"Bitte beantworten Sie die Pflichtfragen und korrigieren Sie markierte Auswahlen.":"Der Fragebogen ist noch nicht weit genug zum Absenden. Ab 90 % können Sie abschließen.");return;}

 var missing=submissionIssues();

 var msg=(IS_COMMUNITY26?"Möchten Sie Ihren aktuellen Stand zur Prüfung übermitteln? Offene und freiwillig ausgelassene Angaben bleiben als offen erkennbar. Eine Übermittlung ist keine vollständige Analyse oder Aufnahmezusage.":"Möchten Sie Ihren Fragebogen jetzt an Protect-12 absenden?")+(missing.length?("\n\nHinweis: "+missing.length+" Pflichtfrage(n) sind noch offen – Sie können trotzdem abschließen."):"");

 if(!confirm(msg))return;

 var url=submitUrlGet();

 if(!url){alert("Es ist noch keine Absende-Adresse hinterlegt (P12_CONFIG.submitUrl).");return;}

 saveRemote(true);

 setState("save","Sende an Protect-12…");

 var body=submitBody(true);body.action="submit";try{body.who=CFG.who||null;}catch(e){}

 var btn=document.getElementById("p12send");if(btn){btn.disabled=true;btn.classList.remove("rdy");}

 fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw new Error(r.status);setState("ok","An Protect-12 übermittelt");if(btn){btn.setAttribute("data-done","1");btn.textContent="Abgesendet ✓";var n=document.getElementById("p12nag");if(n)n.style.display="none";}showDone();}).catch(function(){setState("err","Sendefehler");if(btn){btn.disabled=false;btn.classList.add("rdy");}alert("Versand fehlgeschlagen. Ihr Fortschritt ist gespeichert – bitte versuchen Sie es in einem Moment erneut.");});}

function apiUrl(){return CFG.apiUrl||CFG.webhookUrl;}

function doSave(){ if(!CFG.respondentId||!apiUrl())return; var body=submitBody(); body.action="save"; setState("save","Speichere…"); fetch(apiUrl(),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(function(r){ if(!r.ok)throw 0; dirty=false; setState("ok","Gespeichert "+new Date().toLocaleTimeString("de-DE")); }).catch(function(){ setState("ok","Lokal gespeichert – wird erneut versucht"); }); }

function saveRemote(force){ if(!CFG.respondentId||!apiUrl())return; clearTimeout(srvT); if(force){ doSave(); } else { if(!dirty)return; srvT=setTimeout(doSave,5000); } }

function loadRemote(){ return new Promise(function(res){ if(!CFG.respondentId||!apiUrl()){res(false);return;} var ctrl; try{ctrl=new AbortController();setTimeout(function(){try{ctrl.abort();}catch(e){}},8000);}catch(e){} fetch(apiUrl(),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"load",respondentId:CFG.respondentId}),signal:ctrl&&ctrl.signal}).then(function(r){return r.json();}).then(function(o){ try{ if(o){ if(o.records&&o.records.length&&o.records[0].fields){var _f=o.records[0].fields;var _aj=_f["Antworten-JSON"];if(typeof _aj==="string"&&_aj){try{var _a=JSON.parse(_aj);if(_a&&typeof _a==="object"){answers=_a;serverLoaded=true;}}catch(e){}}if(typeof _f["Sets-JSON"]==="string"&&_f["Sets-JSON"]){try{var _ss=JSON.parse(_f["Sets-JSON"]);if(Array.isArray(_ss))extraSections=_ss;}catch(e){}}} if(o.answers&&typeof o.answers==="object"){answers=o.answers;serverLoaded=true;} else if(typeof o.antwortenJson==="string"&&o.antwortenJson){var a=JSON.parse(o.antwortenJson);if(a&&typeof a==="object"){answers=a;serverLoaded=true;}} if(Array.isArray(o.sections)){extraSections=o.sections;} else if(typeof o.sectionsJson==="string"&&o.sectionsJson){try{var ss=JSON.parse(o.sectionsJson);if(Array.isArray(ss))extraSections=ss;}catch(e){}} } }catch(e){} res(true); }).catch(function(){res(false);}); }); }

function boot(catalog){

 baseCatalog=catalog;

 setState("save","Lade Ihren Stand…");

 loadRemote().then(function(){

  DATA=baseCatalog.concat(!IS_STANDORT8&&!IS_GROUP26&&extraSections&&extraSections.length?extraSections:[]);

  Q_ALL=[];TAB_BY_ID={};DATA.forEach(function(s){s.items.forEach(function(i){if(isQ(i)){Q_ALL.push(i);if(i.type==="tab"&&i.spalten&&i.spalten.length)TAB_BY_ID[i.id]=i;}});});Q_TOTAL=Q_ALL.length;

  shell();

  if(!serverLoaded){load();}
  delete answers._p12_katalog;

  renderAll();

  var has=Object.keys(answers).length>0;

  setState(has?"ok":"", has?(serverLoaded?"Ihr gespeicherter Stand wurde geladen":"Lokaler Fortschritt geladen"):"Bereit");

  window.addEventListener("beforeunload",function(){save();if(dirty&&CFG.respondentId&&apiUrl()){try{var b=submitBody();b.action="save";navigator.sendBeacon(apiUrl(),new Blob([JSON.stringify(b)],{type:"application/json"}));}catch(e){}}});

  if(CFG.respondentId&&apiUrl()){clearInterval(autoTimer);autoTimer=setInterval(function(){if(dirty)saveRemote(true);},180000);}

 });

}

var url=CFG.catalogUrl;

if(!url){ROOT.innerHTML='<p style="font-family:sans-serif;color:#D50000">P12_CONFIG.catalogUrl fehlt.</p>';return;}

fetch(url).then(function(r){return r.json();}).then(boot).catch(function(e){ROOT.innerHTML='<p style="font-family:sans-serif;color:#D50000">Fragenkatalog konnte nicht geladen werden ('+esc(String(e))+').</p>';});

})();
}
