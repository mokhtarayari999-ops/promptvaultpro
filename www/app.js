const A = document.getElementById('app');

const PROMPTS = [
  {cat:"Business & SaaS", title:"Viral SaaS Landing Page Copy", text:"Act as a conversion copywriter. Write high-converting landing page copy for [PRODUCT NAME] targeting [AUDIENCE]. Include: 1) Pain-driven headline, 2) 3 core benefits, 3) Social proof angle, and 4) Urgent CTA."},
  {cat:"Coding & Dev", title:"Senior Full-Stack Code Architect", text:"Act as a Senior Software Engineer. Review the following code for security flaws, memory leaks, and performance bottlenecks, then provide the refactored production-ready version: [PASTE CODE]"},
  {cat:"Social Media", title:"30-Day Viral TikTok/Reels Hooks", text:"Generate 15 curiosity-gap video hooks (under 10 words each) for a creator in the [NICHE] niche. Each hook must stop the scroll in the first 2 seconds."},
  {cat:"Midjourney / Image AI", title:"Photorealistic Studio Product Shot", text:"Commercial studio product photography of [PRODUCT], dramatic rim lighting, matte dark background, 85mm lens, f/1.8, hyper-detailed, 8k resolution, Unreal Engine 5 render style --ar 4:5"},
  {cat:"Marketing & Ads", title:"High-CTR Facebook Ad Script", text:"Write 3 variations of a direct-response ad for [OFFER] using the PAS (Problem-Agitate-Solution) framework. Keep sentences punchy and end with a strong call to action."},
  {cat:"Productivity", title:"80/20 Skill Mastery Roadmap", text:"I want to master [SKILL] in 30 days. Apply the Pareto Principle (80/20 rule) to give me the top 20% concepts that yield 80% of results, broken down into a daily 1-hour schedule."}
];

function go(t, el) {
  document.querySelectorAll('.ni').forEach(x => x.classList.remove('on'));
  if(el) el.classList.add('on');
  if(t === 'lib') {
    A.innerHTML = `<div class="ttl">Pro AI Prompt Library</div><div class="sub">Tap Copy to use in ChatGPT, Gemini, or Claude</div>
      <input id="q" placeholder="Search category or keyword..." oninput="drawLib()">
      <div id="lib-list"></div>`;
    drawLib();
  } else if(t === 'gen') {
    A.innerHTML = `<div class="ttl">Custom Prompt Builder</div><div class="sub">Generate structured mega-prompts instantly</div>
      <div class="card">
        <select id="role"><option>Expert Copywriter</option><option>Senior Software Developer</option><option>Digital Marketing Strategist</option><option>Financial Analyst</option><option>YouTube Scriptwriter</option></select>
        <input id="task" placeholder="What is your goal? (e.g. Write a cold email)">
        <input id="aud" placeholder="Target audience (e.g. Small business owners)">
        <select id="tone"><option>Professional & Persuasive</option><option>Direct & Punchy</option><option>Friendly & Engaging</option><option>Technical & Detailed</option></select>
        <button class="btn" onclick="buildP()">GENERATE MEGA-PROMPT</button>
        <div id="gen-out"></div>
      </div>`;
  } else if(t === 'saved') {
    let saved = JSON.parse(localStorage.getItem('pv_saved') || '[]');
    A.innerHTML = `<div class="ttl">My Personal Vault</div><div class="sub">Save your own winning prompts offline</div>
      <div class="card">
        <input id="stitle" placeholder="Prompt Title (e.g. My YouTube Intro)">
        <textarea id="stext" rows="3" placeholder="Paste your prompt here..."></textarea>
        <button class="btn" onclick="saveP()">SAVE TO VAULT</button>
      </div>
      <div id="saved-list">${saved.length ? saved.map((x,i) => `<div class="card"><b>${x.t}</b><div class="ptxt">${x.p}</div><button class="btn btn-sm" onclick="copyTxt(this, '${encodeURIComponent(x.p)}')">COPY</button> <button class="btn btn-sm" style="background:#EF4444" onclick="delP(${i})">DELETE</button></div>`).join('') : '<div class="sub">No custom prompts saved yet.</div>'}</div>`;
  } else if(t === 'tips') {
    A.innerHTML = `<div class="ttl">Prompt Engineering Frameworks</div><div class="sub">Master formulas used by top AI engineers</div>
      <div class="card"><span class="tag">R.T.F FORMULA</span><div><b>Role + Task + Format</b></div><div class="ptxt">Act as a [ROLE]. Your task is to [TASK]. Present the output as a [FORMAT/TABLE/LIST].</div></div>
      <div class="card"><span class="tag">C.R.I.S.P.E</span><div><b>Capacity + Role + Insight + Statement + Personality + Experiment</b></div><div class="ptxt">Give the AI deep context about who you are, your constraints, and ask for 3 different variations.</div></div>
      <div class="card"><span class="tag">CHAIN OF THOUGHT</span><div><b>Step-by-Step Reasoning</b></div><div class="ptxt">Add "Think step-by-step and explain your reasoning before giving the final answer" to boost accuracy by 40%.</div></div>`;
  }
}

function drawLib() {
  let q = (document.getElementById('q')?.value || '').toLowerCase();
  document.getElementById('lib-list').innerHTML = PROMPTS.filter(x => (x.cat+x.title+x.text).toLowerCase().includes(q)).map(x =>
    `<div class="card"><span class="tag">${x.cat}</span><div><b>${x.title}</b></div><div class="ptxt">${x.text}</div><button class="btn btn-sm" onclick="copyTxt(this, '${encodeURIComponent(x.text)}')">COPY PROMPT</button></div>`
  ).join('');
}

function buildP() {
  let r = document.getElementById('role').value;
  let t = document.getElementById('task').value || 'create high-impact content';
  let a = document.getElementById('aud').value || 'my target customers';
  let tn = document.getElementById('tone').value;
  let res = `Act as a world-class ${r}. Your task is to ${t} specifically tailored for ${a}. Use a ${tn} tone. Avoid fluff, structure the output clearly with bullet points, and provide actionable examples.`;
  document.getElementById('gen-out').innerHTML = `<div class="ptxt" style="margin-top:12px">${res}</div><button class="btn btn-sm" onclick="copyTxt(this, '${encodeURIComponent(res)}')">COPY GENERATED PROMPT</button>`;
}

function saveP() {
  let t = document.getElementById('stitle').value.trim();
  let p = document.getElementById('stext').value.trim();
  if(!t || !p) return;
  let saved = JSON.parse(localStorage.getItem('pv_saved') || '[]');
  saved.unshift({t, p});
  localStorage.setItem('pv_saved', JSON.stringify(saved));
  go('saved');
}

function delP(i) {
  let saved = JSON.parse(localStorage.getItem('pv_saved') || '[]');
  saved.splice(i, 1);
  localStorage.setItem('pv_saved', JSON.stringify(saved));
  go('saved');
}

function copyTxt(btn, enc) {
  navigator.clipboard.writeText(decodeURIComponent(enc));
  let old = btn.innerText; btn.innerText = 'COPIED ✅';
  setTimeout(() => btn.innerText = old, 1500);
}

go('lib');
