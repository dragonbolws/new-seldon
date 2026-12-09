/* ==========================================================
   EDIT EVERYTHING IN THIS BLOCK — names, date, questions, texts
   ========================================================== */
const CONFIG = {

  herName: "Seldon",
  yourName: "me",

  /* Birthday date/time. Format: YYYY-MM-DDTHH:MM:SS */
  targetDate: "2026-12-12T00:00:00",

  /* true  = the curtains stay locked until the birthday arrives
     false = she can open it any time (good for testing) */
  lockUntilBirthday: false,

  /* ---- REEL 1: catch the hearts ---- */
  catchGoal: 10,                 // how many hearts she must catch

  /* ---- REEL 2: the chat game ----
     Each question: "ask" is what you say. Each option has:
       t     = the button text
       ok    = true if it is an accepted answer (you can set several to true)
       reply = what you answer back (roast for wrong ones, love for right ones)   */
  chat: [
    {
      ask: "Okay, quick test. Who is the best person in this chat? 👀",
      options: [
        { t: "Me, obviously😌", ok: true, reply: "Correct. Smart girl." },
        { t: "You", ok: false, reply: "Cute confidence, wrong answer 😭 try again" },
        { t: "The chai", ok: false, reply: "Chai is a close second. Try again 😤" }
      ]
    },
    {
      ask: "Who sends the longest voice notes?",              // <-- EDIT
      options: [
        { t: "You", ok: false, reply: "Honestly… no. You wish 😂" },
        { t: "Me, I can't stop talking", ok: true, reply: "Guilty. And I listen to you every second ❤️" },
        { t: "Nobody", ok: false, reply: "Liar. We both know the truth." }
      ]
    },
    {
      ask: "What do I say whenever you're sad?",              // <-- EDIT
      options: [
        { t: "\"I'm here\"", ok: true, reply: "Always. Even at 3am." },
        { t: "\"Eat something\"", ok: true, reply: "Also true 😂 priorities." },
        { t: "Nothing, I ignore you", ok: false, reply: "Excuse me?? Try again 😠" }
      ]
    },
    {
      ask: "Last one. How much do you love me?",
      options: [
        { t: "A little", ok: false, reply: "A LITTLE?! Look at me. Try again 🥺" },
        { t: "More than chai", ok: true, reply: "That's the highest honour. I love you too 🥹" },
        { t: "Infinity +1", ok: true, reply: "Infinity +2. No arguing." }
      ]
    }
  ],

  /* ---- REEL 3: memory match ----
     4 photos, each appears twice. Use the same photo1-4.jpg names. */
  memoryPhotos: [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg"
  ],

  /* ---- REEL 4: scratch card ---- */
  scratchText: "You are my favourite person in the whole world 💛",

  /* ---- REEL 5: pick a gift (whichever box she picks, she wins) ---- */
  vouchers: [
    "One FREE hug, valid forever 🤗",
    "One dinner, your choice, my treat 🍕",
    "One movie night, you pick the film 🎬"
  ],

  /* ---- FINALE ---- */
  finalTitle: "Happy Birthday, Seldon!",
  finalSub: "make a wish, I already know it comes true",
  finalPhotos: [
    { src: "images1.jpg", cap: "the day at the lake" },
    { src: "images2.jpg", cap: "your terrible jokes" },
    { src: "images3.jpg", cap: "3am phone calls" },
    { src: "images4.jpg", cap: "that road trip" },
    { src: "images5.jpg", cap: "rainy day chai" },
    { src: "images6.jpg", cap: "your last birthday" }
  ],
  finalMessage:
    "Whatever this year brings, may it bring you more reasons to laugh " +
    "the way you do, and people who love you the way you deserve. " +
    "I'm always one call away. Love you, always.",
  revealLabel: "Your real surprise",
  revealText: "Your day isn't over yet. Someone is coming to take you out and make this birthday one you'll never forget. Wear something beautiful, though you'll still be the prettiest thing in the room 💛",
  signoff: "made with a lot of love, for you"
};
/* ========================================================== */


/* ---------- basics ---------- */
const stage = document.getElementById("stage");
const progress = document.getElementById("progress");
const bar = document.getElementById("bar");
const stepLabel = document.getElementById("stepLabel");

const REELS = ["catch", "chat", "memory", "scratch", "gifts", "finale"];
const TOTAL = REELS.length;
let cleanup = null;

function el(html){
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function shuffle(a){
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function go(n){
  if (cleanup){ cleanup(); cleanup = null; }
  stage.innerHTML = "";
  window.scrollTo(0, 0);
  progress.hidden = false;
  bar.style.width = ((n - 1) / TOTAL * 100) + "%";
  stepLabel.textContent = `Reel ${n} of ${TOTAL}`;

  const page = el(`<section class="page"></section>`);
  stage.appendChild(page);

  const next = () => go(n + 1);
  const fn = { catch: reelCatch, chat: reelChat, memory: reelMemory, scratch: reelScratch, gifts: reelGifts, finale: reelFinale }[REELS[n - 1]];
  fn(page, next);
}

function nextButton(page, label, onClick){
  const b = el(`<button class="btn">${label}</button>`);
  b.addEventListener("click", onClick);
  page.appendChild(b);
  b.scrollIntoView({ behavior: "smooth", block: "center" });
}


/* ---------- curtain + countdown ---------- */
const TARGET = new Date(CONFIG.targetDate);
document.getElementById("starring").textContent = `starring the one and only ${CONFIG.herName} ✦`;

function tick(){
  const diff = Math.max(0, TARGET - new Date());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cd-days").textContent  = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-mins").textContent  = String(m).padStart(2, "0");
  document.getElementById("cd-secs").textContent  = String(s).padStart(2, "0");

  const btn = document.getElementById("openBtn");
  if (CONFIG.lockUntilBirthday && diff > 0){
    btn.disabled = true;
    btn.textContent = "Locked until the big day 🔒";
  } else if (btn.disabled && btn.dataset.opened !== "1"){
    btn.disabled = false;
    btn.textContent = "Open the Curtains";
  }
}
tick();
setInterval(tick, 1000);

document.body.style.overflow = "hidden";
progress.hidden = true;

document.getElementById("openBtn").addEventListener("click", function(){
  this.dataset.opened = "1";
  document.getElementById("curtain-wrap").classList.add("open");
  document.body.style.overflow = "auto";
  setTimeout(() => go(1), 900);
});


/* ==========================================================
   REEL 1 — CATCH THE HEARTS
   ========================================================== */
function reelCatch(page, next){
  const goal = CONFIG.catchGoal;
  let score = 0, done = false;

  page.innerHTML = `
    <div class="eyebrow">Reel One</div>
    <h2 class="title">Catch My Hearts</h2>
    <p class="sub">tap ${goal} hearts before they float away 💘</p>
    <div class="score" id="score">0 / ${goal}</div>
    <div class="play-area" id="area"></div>`;

  const area = page.querySelector("#area");
  const scoreEl = page.querySelector("#score");
  const faces = ["❤️", "💖", "💘", "💝", "💗", "💕"];

  function spawn(){
    if (done) return;
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = faces[Math.floor(Math.random() * faces.length)];
    h.style.left = (4 + Math.random() * 82) + "%";
    h.style.fontSize = (30 + Math.random() * 22) + "px";
    h.style.setProperty("--rise", -(area.clientHeight + 100) + "px");
    h.style.animationDuration = (3 + Math.random() * 2.5) + "s";
    h.addEventListener("animationend", () => { if (!h.classList.contains("pop")) h.remove(); });

    const hit = e => {
      e.preventDefault();
      if (done || h.classList.contains("pop")) return;
      h.classList.add("pop");
      setTimeout(() => h.remove(), 350);
      score++;
      scoreEl.textContent = `${score} / ${goal}`;
      if (score >= goal) finish();
    };
    h.addEventListener("pointerdown", hit);
    area.appendChild(h);
  }

  const timer = setInterval(spawn, 520);
  spawn();
  cleanup = () => { done = true; clearInterval(timer); };

  function finish(){
    done = true;
    clearInterval(timer);
    area.querySelectorAll(".heart:not(.pop)").forEach(x => x.remove());
    miniBurst();
    page.appendChild(el(`<p class="win-text">You caught my heart. Again. 😌</p>`));
    nextButton(page, "Next reel →", next);
  }
}


/* ==========================================================
   REEL 2 — CHAT GAME
   ========================================================== */
function reelChat(page, next){
  page.innerHTML = `
    <div class="eyebrow">Reel Two</div>
    <h2 class="title">Let's Chat</h2>
    <p class="sub">answer me properly, I'm watching 👀</p>
    <div class="chat" id="chat"></div>
    <div class="replies" id="replies"></div>`;

  const chat = page.querySelector("#chat");
  const replies = page.querySelector("#replies");
  let q = 0;
  let alive = true;
  cleanup = () => { alive = false; };

  function addBubble(text, who){
    const b = el(`<div class="bubble ${who}"></div>`);
    b.textContent = text;
    chat.appendChild(b);
    chat.scrollTop = chat.scrollHeight;
  }

  function meSays(text, cb){
    const t = el(`<div class="bubble me typing"><i></i><i></i><i></i></div>`);
    chat.appendChild(t);
    chat.scrollTop = chat.scrollHeight;
    setTimeout(() => {
      if (!alive) return;
      t.remove();
      addBubble(text, "me");
      if (cb) cb();
    }, 900);
  }

  function ask(){
    if (q >= CONFIG.chat.length){
      replies.innerHTML = "";
      meSays("Okay okay, you passed. Come see what's next 💌", () => {
        miniBurst();
        nextButton(page, "Next reel →", next);
      });
      return;
    }
    const item = CONFIG.chat[q];
    replies.innerHTML = "";
    meSays(item.ask, () => showOptions(item));
  }

  function showOptions(item){
    replies.innerHTML = "";
    item.options.forEach(opt => {
      const b = el(`<button class="reply"></button>`);
      b.textContent = opt.t;
      b.addEventListener("click", () => {
        addBubble(opt.t, "her");
        if (opt.ok){
          replies.innerHTML = "";
          meSays(opt.reply, () => { q++; setTimeout(ask, 500); });
        } else {
          b.classList.add("used");
          meSays(opt.reply);
        }
      });
      replies.appendChild(b);
    });
  }

  ask();
}


/* ==========================================================
   REEL 3 — MEMORY MATCH
   ========================================================== */
function reelMemory(page, next){
  page.innerHTML = `
    <div class="eyebrow">Reel Three</div>
    <h2 class="title">Match Our Memories</h2>
    <p class="sub">flip the cards and find the matching pairs 📸</p>
    <div class="score" id="moves">Moves: 0</div>
    <div class="grid" id="grid"></div>`;

  const grid = page.querySelector("#grid");
  const movesEl = page.querySelector("#moves");
  const cards = shuffle([...CONFIG.memoryPhotos, ...CONFIG.memoryPhotos]);
  const emoji = ["🌸", "☕", "🚗", "🎂", "🦋", "💌"];

  let first = null, lock = false, moves = 0, matched = 0;

  cards.forEach((src, i) => {
    const key = CONFIG.memoryPhotos.indexOf(src);
    const c = el(`
      <button class="mcard" aria-label="card">
        <div class="inner">
          <div class="face front">✦</div>
          <div class="face back"><div class="ph" style="background-image:url('${src}')">${emoji[key % emoji.length]}</div></div>
        </div>
      </button>`);
    c.dataset.key = key;

    // if the photo exists, hide the emoji fallback
    const probe = new Image();
    probe.onload = () => { c.querySelector(".ph").textContent = ""; };
    probe.src = src;

    c.addEventListener("click", () => {
      if (lock || c.classList.contains("flipped") || c.classList.contains("matched")) return;
      c.classList.add("flipped");
      if (!first){ first = c; return; }

      moves++;
      movesEl.textContent = `Moves: ${moves}`;
      if (first.dataset.key === c.dataset.key){
        first.classList.add("matched");
        c.classList.add("matched");
        first = null;
        matched++;
        if (matched === CONFIG.memoryPhotos.length){
          setTimeout(() => {
            miniBurst();
            page.appendChild(el(`<p class="win-text">Every memory matched. Just like us 💛</p>`));
            nextButton(page, "Next reel →", next);
          }, 500);
        }
      } else {
        lock = true;
        setTimeout(() => {
          first.classList.remove("flipped");
          c.classList.remove("flipped");
          first = null;
          lock = false;
        }, 850);
      }
    });
    grid.appendChild(c);
  });
}


/* ==========================================================
   REEL 4 — SCRATCH CARD
   ========================================================== */
function reelScratch(page, next){
  page.innerHTML = `
    <div class="eyebrow">Reel Four</div>
    <h2 class="title">Scratch To Reveal</h2>
    <p class="sub">use your finger (or mouse) and scratch the gold 🪙</p>
    <div class="scratch-card" id="card">
      <div class="under">${CONFIG.scratchText}</div>
      <canvas id="sc"></canvas>
    </div>`;

  const card = page.querySelector("#card");
  const cv = page.querySelector("#sc");
  const W = card.clientWidth, H = card.clientHeight;
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  const g = c.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#e3b567");
  g.addColorStop(.5, "#f0d59b");
  g.addColorStop(1, "#d9a455");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(90,59,64,.55)";
  c.font = "600 18px Inter, sans-serif";
  c.textAlign = "center";
  c.fillText("✦ SCRATCH HERE ✦", W / 2, H / 2 + 6);

  c.globalCompositeOperation = "destination-out";

  let drawing = false, finished = false, strokes = 0;

  function pos(e){
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
  }

  function scratch(e){
    if (!drawing || finished) return;
    const p = pos(e);
    c.beginPath();
    c.arc(p.x, p.y, 20, 0, Math.PI * 2);
    c.fill();
    if (++strokes % 6 === 0) check();
  }

  function check(){
    const data = c.getImageData(0, 0, W, H).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 16){ total++; if (data[i] === 0) clear++; }
    if (clear / total > 0.5) finish();
  }

  function finish(){
    finished = true;
    cv.style.transition = "opacity .6s ease";
    cv.style.opacity = "0";
    setTimeout(() => cv.remove(), 700);
    miniBurst();
    page.appendChild(el(`<p class="win-text">Told you 😌</p>`));
    nextButton(page, "Next reel →", next);
  }

  cv.addEventListener("pointerdown", e => { drawing = true; cv.setPointerCapture(e.pointerId); scratch(e); });
  cv.addEventListener("pointermove", scratch);
  cv.addEventListener("pointerup", () => { drawing = false; });
  cv.addEventListener("pointercancel", () => { drawing = false; });
}


/* ==========================================================
   REEL 5 — PICK A GIFT
   ========================================================== */
function reelGifts(page, next){
  page.innerHTML = `
    <div class="eyebrow">Reel Five</div>
    <h2 class="title">Pick One Gift</h2>
    <p class="sub">choose wisely… (there's no wrong box 🤭)</p>
    <div class="gifts" id="gifts"></div>
    <div id="out"></div>`;

  const gifts = page.querySelector("#gifts");
  const out = page.querySelector("#out");
  let picked = false;

  const items = shuffle(CONFIG.vouchers).slice(0, 3);
  items.forEach(text => {
    const b = el(`<button class="gift" aria-label="gift box">🎁</button>`);
    b.addEventListener("click", () => {
      if (picked) return;
      picked = true;
      b.classList.add("chosen");
      b.textContent = "🎉";
      gifts.querySelectorAll(".gift").forEach(x => { if (x !== b) x.classList.add("gone"); });
      out.appendChild(el(`<div class="voucher"><small>Your voucher</small><p>${text}</p></div>`));
      burstConfetti();
      nextButton(page, "Last reel →", next);
    });
    gifts.appendChild(b);
  });
}


/* ==========================================================
   REEL 6 — FINALE
   ========================================================== */
function reelFinale(page){
  bar.style.width = "100%";
  stepLabel.textContent = "Unlocked 🔓";

  const photos = CONFIG.finalPhotos.map(p => `
    <figure class="polaroid">
      <span class="pin"></span>
      <div class="ph-photo" style="background-image:url('${p.src}')"></div>
      <figcaption>${p.cap}</figcaption>
    </figure>`).join("");

  page.innerHTML = `
    <div class="eyebrow">Final Reel</div>
    <h2 class="title">${CONFIG.finalTitle}</h2>
    <p class="sub">${CONFIG.finalSub}</p>
    <div class="polaroids">${photos}</div>
    <div class="cake" id="cake">
      <div class="candle"><div class="flame"></div></div>
      <div class="layer top"></div>
      <div class="layer"></div>
    </div>
    <p class="cake-hint" id="hint">tap the candle to blow it out</p>
    <div id="after"></div>`;

  burstConfetti();

  const cake = page.querySelector("#cake");
  const after = page.querySelector("#after");
  let blown = false;

  cake.addEventListener("click", () => {
    if (blown) return;
    blown = true;
    cake.classList.add("blown");
    page.querySelector("#hint").textContent = "wish made ✨";
    burstConfetti();

    const b = el(`<button class="btn">Reveal My Wish For You</button>`);
    b.addEventListener("click", () => {
      b.remove();
      after.appendChild(el(`<p class="final-msg">${CONFIG.finalMessage}</p>`));
      after.appendChild(el(`<div class="reveal-box"><div class="eyebrow">${CONFIG.revealLabel}</div><p>${CONFIG.revealText}</p></div>`));
      after.appendChild(el(`<p class="footer-note">${CONFIG.signoff} — ${CONFIG.yourName}</p>`));
      burstConfetti();
      setTimeout(burstConfetti, 900);
    });
    after.appendChild(b);
  });
}


/* ---------- confetti ---------- */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
window.addEventListener("resize", resize);

let particles = [];

function spawnConfetti(count, x, y, power){
  const wasEmpty = particles.length === 0;
  const colors = ["#e3b567", "#e98a9c", "#f6ecdb", "#7c1f30", "#f0d59b"];
  for (let i = 0; i < count; i++){
    particles.push({
      x, y,
      vx: (Math.random() - .5) * power,
      vy: (Math.random() - 1.6) * power,
      size: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - .5) * 12,
      life: 0
    });
  }
  if (wasEmpty) requestAnimationFrame(animateConfetti);
}

function burstConfetti(){ spawnConfetti(140, innerWidth / 2, innerHeight * .4, 14); }
function miniBurst(){ spawnConfetti(45, innerWidth / 2, innerHeight * .5, 9); }

function animateConfetti(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.vy += .25; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .6);
    ctx.restore();
  });
  particles = particles.filter(p => p.life < 160 && p.y < innerHeight + 40);
  if (particles.length){
    requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
