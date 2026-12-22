/* HOME */
const STOPS=[["car","The car","Tap the wheel, lights and pedals. Watch what each part does.","#fff"],["words","Word garage","Learn driving words, words with two meanings and word parts.","#ffd100"],["questions","Crack the question","Find the tricky word, say it your way, then choose.","#b8101c"],["road","Road scenes","Who goes first? Decide, then watch it happen.","#fff"],["signs","Signs and lights","Read a sign by its shape and color, even before the words.","#ffd100"],["teen","Teen rules","Permit steps, passengers, curfew and phones.","#00498f"],["test","Test run","25 random questions, like the real test, with feedback.","#00613a"]];
const NAVN={};STOPS.forEach(s=>NAVN[s[0]]=s[1]);
const ICO={car:'<path d="M14 54l6-18q2-6 8-6h30q6 0 8 6l6 18v16H14z" fill="#0a5cb8"/><path d="M24 48l4-12h30l4 12z" fill="#dff1ff"/><circle cx="24" cy="60" r="5" fill="#fff6c2"/><circle cx="62" cy="60" r="5" fill="#fff6c2"/><path d="M18 70h10v7H18zM58 70h10v7H58z" fill="#17181a"/>',
words:'<text x="43" y="54" font-size="29" font-weight="900" text-anchor="middle">Aa</text><path d="M20 63h46" stroke="#17181a" stroke-width="5"/>',
questions:'<text x="43" y="62" font-size="50" font-weight="900" text-anchor="middle" fill="#fff">?</text>',
road:'<path d="M34 10h18v66H34zM10 34h66v18H10z" fill="#2b2d31"/><path d="M43 12v18M43 56v18M12 43h18M56 43h18" stroke="#ffd100" stroke-width="3" stroke-dasharray="6 4"/>',
signs:'<path d="M43 10L76 43 43 76 10 43z" fill="#ffd100" stroke="#17181a" stroke-width="4"/><path d="M43 60V36M43 28l-9 12h18z" stroke="#17181a" stroke-width="6" fill="#17181a"/>',
teen:'<text x="43" y="58" font-size="38" font-weight="900" text-anchor="middle" fill="#fff">16</text>',
test:'<path d="M22 44l14 15 28-32" fill="none" stroke="#fff" stroke-width="11"/>'};
const icon=(k,c)=>`<svg viewBox="0 0 86 86" aria-hidden="true">${k=="signs"?"":`<rect x="3" y="3" width="80" height="80" rx="12" fill="${c}" stroke="#17181a" stroke-width="3"/>`}${ICO[k]}</svg>`;
const SWAP={
 "must":["You must stop at the stop sign.","No choice. It's the law.","g"],
 "may":["You may turn right on red after stopping.","You are allowed. You can also wait.","g"],
 "may not":["You may not pass on the shoulder.","Not allowed. Ever.","r"],
 "unless":["Stop for the school bus unless a median separates you.","Stop. There is only one special case when you don't.","y"],
 "except":["All of these are laws except…","Now you want the odd one out.","y"]};
pages.home=()=>{app.innerHTML=`<section class="sun hero"><div class="w two">
<div><h1 tabindex="-1">Know the road. Know the words. Pass the permit test.</h1>
<p>The Connecticut test has 25 questions. You need 20 right. Many wrong answers come from one small word, like <b>unless</b> or <b>may not</b>. Learn the driving and the wording here.</p>
<div class="row"><a class="btn go" href="#car">Start with the car</a><a class="btn" href="#test">Try a test run</a></div></div>
<svg class="scene" viewBox="0 0 640 470" role="img" aria-label="A highway at sunrise with an overhead sign. The sign shows a test word.">
<defs><linearGradient id="hs" x2="0" y2="1"><stop stop-color="#4aa7dc"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient></defs>
<path fill="url(#hs)" d="M0 0h640v300H0z"/><circle cx="450" cy="225" r="42" fill="#fff7d6"/>
<path d="M0 238q90-50 190-22t210-10 240 4v100H0z" fill="#86b8a0"/><path d="M0 268q120-44 250-18t390-14v80H0z" fill="#3f8262"/><path d="M0 285h640v185H0z" fill="#2c6549"/>
<path d="M294 272h52l250 198H44z" fill="#3a3d42"/><path d="M294 272L44 470h16l240-198zM346 272l250 198h-16L340 272z" fill="#fff"/>
<path d="M318 285h4l2 20h-8zM315 320h10l4 34h-18zM309 374h22l8 60h-38z" fill="#ffd100"/>
<path d="M78 66h12v330H78zM550 66h12v330h-12zM78 66h484v10H78zM78 92h484v8H78z" fill="#8d949c"/><path d="M78 66h5v330h-5zM550 66h5v330h-5z" fill="#c3c9cf"/>
<g><rect x="134" y="38" width="372" height="146" rx="14" fill="#00613a"/><rect x="142" y="46" width="356" height="130" rx="9" fill="none" stroke="#fff" stroke-width="4"/><text x="320" y="82" text-anchor="middle" fill="#fff" font-size="20" font-weight="700">Watch for this word</text><text id="hw" x="320" y="146" text-anchor="middle" fill="#fff" font-size="60" font-weight="900">unless</text></g>
<g transform="translate(424 352)"><ellipse cx="0" cy="66" rx="76" ry="10" fill="#0005"/><path d="M-66 20Q-62-4-46-8L-34-38Q-30-46-20-46H20Q30-46 34-38L46-8Q62-4 66 20V52H-66z" fill="#b8101c"/><path d="M-40-10L-29-35Q-27-39-20-39H20Q27-39 29-35L40-10z" fill="#1d2c38"/><path d="M-40-10L-29-35Q-27-39-20-39H-4L-18-10z" fill="#4c6b80"/><path d="M-66 20Q0 32 66 20V30Q0 42-66 30z" fill="#8c0a14"/><rect x="-60" y="10" width="24" height="12" rx="4" fill="#ff6a5e"/><rect x="36" y="10" width="24" height="12" rx="4" fill="#ff6a5e"/><rect x="-20" y="30" width="40" height="17" rx="3" fill="#fff"/><text x="0" y="43" font-size="12" font-weight="800" text-anchor="middle" fill="#00498f">PERMIT</text><path d="M-58 52h24v14h-24zM34 52h24v14H34z" fill="#17181a"/></g>
</svg></div></section>
<section class="band"><div class="w two even"><div><h2>One word changes everything</h2><p>Tap a word. Watch how the rule changes.</p><div class="row" id="sw">${Object.keys(SWAP).map(k=>`<button class="btn" type="button" aria-pressed="false" data-k="${k}">${k}</button>`).join("")}</div></div><div class="card" id="so" role="status"></div></div></section>
<section class="band soft"><div class="w"><h2>Pick a stop</h2><p>Go in order, or jump to what you need.</p><ol class="stops">${STOPS.map(s=>`<li><a href="#${s[0]}">${icon(s[0],s[3])}<div><h3>${s[1]}</h3><p>${s[2]}</p></div></a></li>`).join("")}</ol></div></section>
<section class="band"><div class="w two even"><div><h2>Reading help on every page</h2><ul><li>Tap the speaker to hear the text.</li><li><button type="button" class="sig" data-w="unless">Yellow words</button> are question words. They change what a question asks.</li><li>Words with a <button type="button" class="voc" data-w="yield">dotted line</button> are driving words. Tap them for the meaning.</li><li>Open Settings for bigger text, slower speech, more detail or Spanish vocabulary.</li></ul></div>
<div><h2>What the real test is like</h2><ul><li>25 questions, and 20 correct to pass</li><li>You take the vision test first</li><li>If you don't pass, you wait 7 days and pay $40 to try again</li><li>It comes in 11 languages at the office. More are offered on paper if you ask.</li></ul><p class="sm">Need a different way to take the test? Ask the DMV's <a href="https://portal.ct.gov/dmv">Customer Accommodations Unit</a> early, before you book.</p></div></div></section>`;
const set=k=>{const s=SWAP[k];$$("#sw .btn").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k==k));$("#hw").textContent=k;$("#so").innerHTML=`<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${say(s[0]+" "+s[1])}<p class="swap">${s[0].replace(k,`<span class="sig">${k}</span>`)}</p></div><p style="margin:0">${s[1]}</p>`};
$("#sw").onclick=e=>{const b=e.target.closest("[data-k]");b&&set(b.dataset.k)};set("unless")};
