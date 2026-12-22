/* SHARED TOOLS */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,app=$("#app");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plain=s=>s.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const canSay="speechSynthesis" in window;if(!canSay)root.classList.add("nospeech");
/* VOICES: score each voice on the device, best first. Students can choose another in Settings. */
const rate=v=>{const n=v.name;return(/natural|neural|premium|siri/i.test(n)?60:/enhanced|online/i.test(n)?50:/^google/i.test(n)?40:/samantha|ava|allison|zoe|evan|nathan|aria|jenny|guy/i.test(n)?30:/chrome ?os|english united states/i.test(n)?20:10)+(/^en[-_]US/i.test(v.lang)?8:0)-(/espeak|compact|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(n)?100:0)};
const voices=l=>canSay?speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(l)).sort((a,b)=>rate(b)-rate(a)):[];
const listVoices=()=>{const s=$("#s-voice"),L=voices("en"),was=s.value,good=L.filter(v=>rate(v)>0),show=(good.length?good:L).slice(0,12);s.replaceChildren(...show.map((v,i)=>new Option(v.name.replace(/^Microsoft |\s*\(English.*?\)| - English.*$/g,"")+(i?"":" (best match)"),v.voiceURI)));if(show.some(v=>v.voiceURI==was))s.value=was;$("#voicebox").hidden=!show.length};
if(canSay){listVoices();speechSynthesis.addEventListener?.("voiceschanged",listVoices)}
/* one sentence at a time: gives real pauses, and long text does not cut off */
const speak=(t,lang)=>{if(!canSay)return;const was=speechSynthesis.speaking&&speak.last===t;speechSynthesis.cancel();speak.last=t;if(was)return;
 const l=(lang||"en").slice(0,2),v=l=="en"?voices("en").find(x=>x.voiceURI==$("#s-voice").value)||voices("en")[0]:voices(l)[0];
 speak.q=t.replace(/\b([ap])\.m\.(?=\s+[A-Z]|\s*$)/g,"$1m.").replace(/\b([ap])\.m\./g,"$1m").replace(/([.!?:])\s+/g,"$1\n").split("\n").filter(x=>x.trim()).map(x=>{const u=new SpeechSynthesisUtterance(x.trim());u.lang=v?.lang||(l=="en"?"en-US":l);if(v)u.voice=v;u.rate=$("#s-slow").checked?.7:.95;speechSynthesis.speak(u);return u})};
const say=(t,lang)=>`<button class="say" type="button" data-say="${esc(plain(t))}"${lang?` data-lang="${lang}"`:""} aria-label="Read aloud"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M18.5 5q6 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
/* feedback box: kind ok | no | "" */
const fb=(kind,head,body)=>`<div class="fb ${kind}" role="status">${say(head+". "+body)}<div><b class="h">${kind=="ok"?"✓ ":kind=="no"?"✗ ":""}${head}</b><p>${body}</p></div></div>`;
const pick=a=>a[Math.random()*a.length|0];
const YES=["Yes!","That's it.","Correct.","You got it."],NO=["Not quite.","Not this one.","Good try. Look again."];
/* mark question words and vocabulary in any sentence */
const VF={};WORDS.forEach(w=>[w.t,...(w.f||[])].forEach(f=>VF[f.toLowerCase()]=w));
const vocRe=Object.keys(VF).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[-]/g,"\\-")).join("|");
const sigRe=[...SIG].sort((a,b)=>b.k.length-a.k.length).map(s=>s.r).join("|").split("|").sort((a,b)=>b.length-a.length).join("|");
const sigOf=t=>SIG.find(s=>new RegExp("^("+s.r+")$","i").test(t));
const markRe=new RegExp("\\b("+sigRe+")\\b|\\b("+vocRe+")\\b","gi");
const mark=t=>t.replace(markRe,(m,s)=>`<button type="button" class="${s?"sig":"voc"}" data-w="${m.toLowerCase()}">${m}</button>`);
const sigsIn=t=>[...new Set([...t.matchAll(new RegExp("\\b("+sigRe+")\\b","gi"))].map(m=>sigOf(m[0])))].filter(Boolean);
const vocIn=t=>[...new Set([...t.matchAll(new RegExp("\\b("+vocRe+")\\b","gi"))].map(m=>VF[m[0].toLowerCase()]))];
const pop=$("#pop"),showPop=k=>{const s=sigOf(k),v=VF[k];pop.hidden=false;
 pop.innerHTML=(s?say(s.k+". "+s.d+" "+s.w):say(v.t+". "+v.d))+"<div>"+(s?`<p><b>${s.k}</b>: ${s.d}</p><p class="sm">${s.w}</p>`:`<p><b>${v.t}</b>: ${v.d}</p><p class="es" lang="es"><b>${v.es}</b>: ${v.ed}</p>`)+`</div><button class="x" type="button" aria-label="Close">✕</button>`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)return speak(b.dataset.say,b.dataset.lang);
 const w=e.target.closest("[data-w]");if(w)return showPop(w.dataset.w);if(e.target.closest(".pop .x"))pop.hidden=true});
document.addEventListener("keydown",e=>{if(e.key=="Escape")pop.hidden=true;
 const g=e.target.closest?.("svg [role=button]");if(g&&(e.key=="Enter"||e.key==" ")){e.preventDefault();g.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
/* a small multiple choice block. opts: [{x,n,ok}] */
const ask=(el,{q,opts,why,keep,done,again=true})=>{const o=keep?opts:shuf(opts);let tries=0;
 el.innerHTML=(q?`<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${say(plain(q)+". "+o.map((x,i)=>"ABCD"[i]+". "+plain(x.x)).join(". "))}<div class="stem">${q}</div></div>`:"")+`<ul class="opts">${o.map((x,i)=>`<li><button type="button" class="opt" data-i="${i}"><i>${"ABCD"[i]}</i><span>${x.x}</span></button></li>`).join("")}</ul><div class="out"></div>`;
 $$(".opt",el).forEach(b=>b.onclick=()=>{const x=o[b.dataset.i];tries++;b.classList.add(x.ok?"ok":"no");
  if(!x.ok&&again){b.disabled=true;$(".out",el).innerHTML=fb("no",pick(NO),(x.n||"")+" Try another one.");return}
  $$(".opt",el).forEach((c,i)=>{c.disabled=true;if(o[i].ok)c.classList.add("ok");else c.classList.add("dim")});
  $(".out",el).innerHTML=fb(x.ok?"ok":"no",x.ok?pick(YES):pick(NO),(x.ok?"":(x.n||"")+" ")+why);done&&done(x.ok&&tries==1)})};
/* a deck of small questions with a Next button */
const deck=(el,items,render,end)=>{let i=0,first=0;const go=()=>{if(i>=items.length){el.innerHTML=fb("ok","Set finished",`You got ${first} of ${items.length} on the first try. ${end||""}`)+`<button class="btn go" type="button">Go again</button>`;$(".go",el).onclick=()=>{i=first=0;items=shuf(items);go()};return}
 el.innerHTML=`<p class="sm mute">${i+1} of ${items.length}</p><div class="dk"></div><div class="nx"></div>`;
 render($(".dk",el),items[i],ok=>{if(ok)first++;$(".nx",el).innerHTML=`<button class="btn go" type="button">Next</button>`;$(".nx button",el).onclick=()=>{i++;go()}})};go()};
/* top-down car for road pictures. Front points up. */
const topCar=(id,c="#0a5cb8",o="")=>`<g id="${id}" class="mv"><rect x="-17" y="-31" width="36" height="66" rx="10" fill="#0003"/><rect x="-16" y="-33" width="32" height="64" rx="10" fill="${c}"/><path d="M-12-14Q0-21 12-14L10-3H-10z" fill="#17232e"/><path d="M-10 17H10L12 24Q0 28-12 24z" fill="#17232e"/><rect x="-10" y="-1" width="20" height="16" rx="3" fill="#ffffff40"/><path d="M-14-29h7v4h-7zM7-29h7v4H7z" fill="#fff6c2"/><path d="M-14 27h7v4h-7zM7 27h7v4H7z" fill="#d1121f"/>${o}</g>`;
const pages={};
