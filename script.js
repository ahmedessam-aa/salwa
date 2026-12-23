/* ==========================================================
   ✦ EDIT ONLY THIS CONFIG BLOCK ✦
   ========================================================== */
const CONFIG = {
  him: "أحمد",
  her: "سلوى",
  // The password = the day you met  (day / month / year)
  date: { d: 4, m: 4, y: 2021 },
  monthName: "أبريل",
  hint: "تلميح: اليوم اللي حكايتنا بدأت فيه — يوم ٤ في شهر ٤ ❤️",
  // OUR SONG — option 1: put the mp3 next to index.html.  Option 2: paste a YouTube video id (works after you publish the site online).
  song: { title: "أغنيتنا", artist: "اسم الفنان", file: "music.mp3", youtubeId: "" },
  snow: "auto",                  // "auto" = winter season only · true = always · false = never

  timeline: [
    { date: "4 أبريل 2021", title: "اليوم اللي بدأ فيه كل شيء",  text: "في يوم عادي جدًا، دخلتِ حياتي من غير ما أحس، وبقى كل يوم بعده مختلف. ده اليوم اللي عرفت فيه إن قلبي لقى بيته." },
    { date: "أول مرة",     title: "أول ضحكة سمعتها منك",       text: "ضحكتك كانت أجمل صوت سمعته. ساعتها اتمنيت لو الوقت يقف عشان أفضل أسمعها." },
    { date: "لحظة فارقة",   title: "لما عرفت إنك الأمان",        text: "في يوم مليان تعب لقيتك جنبي من غير ما أطلب. ساعتها فهمت إن الحب مش كلام، الحب إنك تكوني موجودة." },
    { date: "النهاردة",     title: "ولسه الحكاية مكملة",        text: "كل يوم بيعدي بحبك فيه أكتر من اللي قبله، وكل حلم بحلمه بقى فيه اسمك." }
  ],

  photos: [   // put your pictures inside the /photos folder with these names
    { src: "photos/1.jpg", caption: "أول صورة لنا" },
    { src: "photos/2.jpg", caption: "ضحكتك دي" },
    { src: "photos/3.jpg", caption: "يوم لا ينسى" },
    { src: "photos/4.jpg", caption: "معاكي كل حاجة أحلى" },
    { src: "photos/5.jpg", caption: "لحظة من القلب" },
    { src: "photos/6.jpg", caption: "ولسه كتير جاي" }
  ],

  reasons: [
    "عشان ضحكتك بتنوّر أي مكان",
    "عشان معاكي بحس إني في بيتي",
    "عشان قلبك أطيب قلب عرفته",
    "عشان بتسمعيني حتى لو ساكت",
    "عشان عيونك بتحكي كل حاجة",
    "عشان بتفهميني من غير كلام",
    "عشان بتخلي الأيام العادية مميزة",
    "عشان دعمك لي في كل خطوة",
    "عشان حنيتك اللي مفيش زيها",
    "عشان معاكي بحلم بكرة أحلى",
    "عشان أنتِ أنتِ، بكل تفاصيلك",
    "عشان ببساطة.. أنتِ حبي الأول والأخير"
  ],

  openWhen: [
    { title: "لما تشتاقيلي", text: "اقفلي عينك وخدي نفس عميق.. أنا هنا، حتى لو بعيد. كل مرة بتشتاقيلي فيها، اعرفي إني بشتاق أضعاف. قريب جدًا هنتقابل، وهاخدك في حضني لحد ما الشوق ده كله يخلص." },
    { title: "لما تكوني زعلانة", text: "أنا آسف لو كنت سبب زعلك، وأنا هنا عشان أسمعك. مفيش حاجة في الدنيا تستاهل دمعة من عيونك. كلميني، وأنا وعد مني هحاول أصلّح كل حاجة." },
    { title: "لما مش قادرة تنامي", text: "تخيّلي إني جنبك دلوقتي وماسك إيدك. سيبي كل الأفكار وغمضي عينك.. بكرة يوم جديد وأنا فيه معاكي. تصبحي على خير يا أجمل حلم." },
    { title: "لما تحتاجي تضحكي", text: "افتكري يوم ما ضحكنا لحد ما وجعنا بطننا من غير سبب! أنتِ أجمل لما بتضحكي، وأنا مستعد أعمل أي حاجة عشان أشوف الضحكة دي كل يوم." },
    { title: "لما تشكي في نفسك", text: "أنتِ أقوى وأجمل وأذكى مما تتخيلي. أنا شايف فيكي حاجات أنتِ نفسك لسه ما اكتشفتيهاش. وأنا فخور بيكي في كل خطوة بتخطيها." }
  ],

  coupons: [
    "عشاء رومانسي على حسابي والاختيار ليكي",
    "حضن طويل من غير ما حد يسأل ليه",
    "ليلة أفلام وأنتِ اللي تختاري الفيلم",
    "طلب واحد من غير أي نقاش",
    "مشروب دافي من إيدي في ليلة شتا",
    "خروجة وجهتها من اختيارك"
  ],

  christmas: { title: "ليالي الشتا أحلى معاكي 🎄", text: "السنة دي كان ليها طعم تاني لأنك فيها. أتمنى كل ليلة شتا نقعد فيها جنب بعض نحكي ونضحك ونحلم. هديتي ليكي مش في علبة.. هي كل اللحظات اللي جاية ومعاكي." },

  wishes: [
    "نسافر مكان أول مرة نروحه سوا",
    "نعمل ذكريات أكتر من السنة اللي فاتت",
    "نحقق حلم من أحلامنا",
    "نفضل نضحك سوا كل يوم",
    "نكبر مع بعض ونبقى أقرب لحلمنا الكبير"
  ],

  letter:
`كل ما بحاول أكتبلك بحس إن الكلام صغير قدام اللي جوايا.
من يوم ما عرفتك وأنا بتعلم يعني إيه الحب الحقيقي؛ إنه أمان، وضحكة، وإيد بتمسك إيدك وقت ما الدنيا تتعب.

شكرًا إنك اخترتيني، وإنك صبرتي عليّا، وإنك بتحبيني بالشكل ده.
وعد مني إني أفضل جنبك في الفرح قبل الحزن، وأحميكي وأسمعك وأضحّكك كل يوم.

أنتِ أجمل حاجة حصلت في حياتي، وأنا ممتن لكل لحظة عدّت معاكي، وبستنى كل اللحظات اللي جاية.`
};

/* ==========================================================
   Engine — no need to edit below
   ========================================================== */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const START = new Date(CONFIG.date.y, CONFIG.date.m - 1, CONFIG.date.d, 0, 0, 0);
const DATE_TXT = `${CONFIG.date.d} ${CONFIG.monthName} ${CONFIG.date.y}`;

/* ----- fill names ----- */
$$(".n-him").forEach(e => e.textContent = CONFIG.him);
$$(".n-her").forEach(e => e.textContent = CONFIG.her);
$$(".n-date").forEach(e => e.textContent = DATE_TXT);

/* ==========================================================
   Floating hearts canvas
   ========================================================== */
const FX = (() => {
  const c = $("#fx"), x = c.getContext("2d");
  let w, h, dpr, parts = [], bursts = [], sparks = [], snow = [], snowOn = false, raf, run = true;
  const cols = ["#E8A0B4", "#F4C6D2", "#D9B77E", "#C9566F", "#F0D9A8"];
  const heart = (ctx, s) => {
    ctx.beginPath();
    ctx.moveTo(0, s * .3);
    ctx.bezierCurveTo(0, -s * .2, -s * .6, -s * .2, -s * .6, s * .15);
    ctx.bezierCurveTo(-s * .6, s * .5, 0, s * .75, 0, s * .95);
    ctx.bezierCurveTo(0, s * .75, s * .6, s * .5, s * .6, s * .15);
    ctx.bezierCurveTo(s * .6, -s * .2, 0, -s * .2, 0, s * .3);
    ctx.fill();
  };
  const mk = (init) => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 30, s: Math.random() * 12 + 6, v: Math.random() * .5 + .25, sw: Math.random() * 1.5 + .5, p: Math.random() * 6.28, a: Math.random() * .35 + .12, col: cols[(Math.random() * cols.length) | 0], rot: (Math.random() - .5) * .6 });
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = w < 700 ? 14 : 26; parts = Array.from({ length: n }, () => mk(true));
  };
  const mkSnow = init => ({ x: Math.random() * w, y: init ? Math.random() * h : -10, r: Math.random() * 2.2 + .8, v: Math.random() * .9 + .5, sw: Math.random() * 1.2 + .3, p: Math.random() * 6.28 });
  const frame = () => {
    x.clearRect(0, 0, w, h);
    if (snowOn) {
      x.fillStyle = "#fff";
      snow.forEach(f => {
        f.y += f.v; f.p += .01; f.x += Math.sin(f.p) * f.sw * .4;
        if (f.y > h + 10) Object.assign(f, mkSnow(false));
        x.globalAlpha = .35 + f.r * .12; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.28); x.fill();
      });
    }
    if (sparks.length) {
      x.save(); x.globalCompositeOperation = "lighter"; sparks = sparks.filter(k => k.life > 0);
      sparks.forEach(k => {
        k.px = k.x; k.py = k.y; k.vx *= .985; k.vy = k.vy * .985 + .035; k.x += k.vx; k.y += k.vy; k.life -= k.dec;
        x.globalAlpha = Math.max(k.life, 0); x.strokeStyle = k.col; x.lineWidth = k.r; x.lineCap = "round";
        x.beginPath(); x.moveTo(k.px, k.py); x.lineTo(k.x, k.y); x.stroke();
      });
      x.restore();
    }
    parts.forEach(p => {
      p.y -= p.v; p.p += .012; p.x += Math.sin(p.p) * p.sw * .3;
      if (p.y < -30) Object.assign(p, mk(false));
      x.save(); x.translate(p.x, p.y); x.rotate(Math.sin(p.p) * p.rot); x.globalAlpha = p.a; x.fillStyle = p.col; heart(x, p.s); x.restore();
    });
    bursts = bursts.filter(b => b.life > 0);
    bursts.forEach(b => {
      b.x += b.vx; b.y += b.vy; b.vy += .05; b.life -= .014; b.rot += b.vr;
      x.save(); x.translate(b.x, b.y); x.rotate(b.rot); x.globalAlpha = Math.max(b.life, 0); x.fillStyle = b.col; heart(x, b.s); x.restore();
    });
    if (run) raf = requestAnimationFrame(frame);
  };
  size(); frame();
  addEventListener("resize", size);
  document.addEventListener("visibilitychange", () => { run = !document.hidden; cancelAnimationFrame(raf); if (run) frame(); });
  return {
    setSnow(on) { snowOn = on; if (on && !snow.length) snow = Array.from({ length: w < 700 ? 45 : 90 }, () => mkSnow(true)); },
    firework(px, py) {
      if (reduced) return;
      const col = ["#F0D9A8", "#E8A0B4", "#FFFFFF", "#D9B77E", "#F4C6D2"][(Math.random() * 5) | 0], n = 70;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.28 + Math.random() * .1, sp = Math.random() * 4.2 + 1.5;
        sparks.push({ x: px, y: py, px, py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, dec: Math.random() * .01 + .01, col, r: Math.random() * 1.6 + 1 });
      }
    },
    burst(px, py, n = 26) {
      if (reduced) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.28, sp = Math.random() * 5 + 2;
        bursts.push({ x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.5, s: Math.random() * 14 + 8, col: cols[(Math.random() * cols.length) | 0], life: 1, rot: 0, vr: (Math.random() - .5) * .2 });
      }
    }
  };
})();

/* ==========================================================
   Password lock
   ========================================================== */
const lockForm = $("#lockForm"), pw = $("#pw"), msg = $("#pwMsg"), card = $("#lockCard");
let tries = 0;
const wrong = ["مش ده التاريخ يا قلبي، جربي تاني 💭", "قربتي.. فكري في يوم ما اتقابلنا", "ركزي شوية، اليوم ده أهم يوم في حياتنا"];

function matches(input) {
  const digits = input.replace(/\D/g, "");
  if (digits.length < 5 || digits.length > 8) return false;
  const y = +digits.slice(-4), rest = digits.slice(0, -4);
  if (y !== CONFIG.date.y) return false;
  for (let i = 1; i < rest.length; i++) {
    if (+rest.slice(0, i) === CONFIG.date.d && +rest.slice(i) === CONFIG.date.m) return true;
  }
  return false;
}
pw.addEventListener("input", () => { pw.value = pw.value.replace(/[^\d\/\-\.\s]/g, ""); msg.textContent = ""; });
lockForm.addEventListener("submit", e => {
  e.preventDefault();
  if (matches(pw.value)) return unlock();
  tries++;
  msg.textContent = tries >= 3 ? CONFIG.hint : wrong[(tries - 1) % wrong.length];
  card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
  pw.select();
});
setTimeout(() => pw.focus({ preventScroll: true }), 400);

function unlock() {
  const r = card.getBoundingClientRect();
  FX.burst(r.left + r.width / 2, r.top + r.height / 2, 60);
  setTimeout(() => FX.burst(innerWidth / 2, innerHeight / 3, 50), 300);
  $("#lock").classList.add("out");
  const site = $("#site"); site.hidden = false;
  scrollTo(0, 0);
  setTimeout(() => { document.body.classList.remove("locked"); $("#lock").style.display = "none"; }, 1000);
  Player.tryPlay();
  startSite();
}

/* ==========================================================
   Site
   ========================================================== */
let started = false;
function startSite() {
  if (started) return; started = true;
  buildTimeline(); buildGallery(); buildReasons(); setupLetter(); Player.mount();
  buildOpenWhen(); buildCoupons(); setupSeason(); setupSnow();
  startCounters(); setupHeart(); setupReveal();
}

/* reveal on scroll */
function setupReveal() {
  const items = $$(".rv");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach((el, i) => { if (el.closest(".hero-in")) el.style.setProperty("--d", (i * .15 + .4) + "s"); io.observe(el); });
}

/* timeline */
function buildTimeline() {
  const ol = $("#timeline");
  ol.innerHTML = CONFIG.timeline.map(t => `<li class="tl rv"><time>${t.date}</time><h3>${t.title}</h3><p>${t.text}</p></li>`).join("");
}

/* gallery + lightbox */
const lb = { el: $("#lightbox"), i: 0 };
function buildGallery() {
  const g = $("#galleryGrid"), rots = [-3, 2, -2, 3, -1.5, 2.5];
  g.innerHTML = "";
  CONFIG.photos.forEach((p, i) => {
    const f = document.createElement("figure");
    f.className = "polaroid rv"; f.style.setProperty("--r", rots[i % rots.length] + "deg"); f.style.setProperty("--d", (i % 3) * .12 + "s");
    f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", p.caption);
    const box = document.createElement("div"); box.className = "ph-img";
    const img = new Image(); img.src = p.src; img.alt = p.caption; img.loading = "lazy"; img.decoding = "async";
    img.onerror = () => { box.classList.add("empty"); box.innerHTML = `<span><b>♥</b>ضعي صورتكم هنا<br><small>${p.src}</small></span>`; p.missing = true; };
    box.append(img);
    const cap = document.createElement("figcaption"); cap.textContent = p.caption;
    f.append(box, cap);
    const open = () => openLb(i);
    f.addEventListener("click", open); f.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open()));
    g.append(f);
  });
}
function showLb() {
  const p = CONFIG.photos[lb.i], box = $("#lbImg");
  box.className = "lb-img";
  if (p.missing) { box.classList.add("empty"); box.textContent = "♥"; }
  else { box.innerHTML = ""; const im = new Image(); im.src = p.src; im.alt = p.caption; box.append(im); }
  $("#lbCap").textContent = p.caption;
}
function openLb(i) { lb.i = i; showLb(); lb.el.showModal(); }
const stepLb = d => { lb.i = (lb.i + d + CONFIG.photos.length) % CONFIG.photos.length; showLb(); };
$("#lbX").onclick = () => lb.el.close();
$("#lbPrev").onclick = () => stepLb(-1);
$("#lbNext").onclick = () => stepLb(1);
lb.el.addEventListener("click", e => { if (e.target === lb.el) lb.el.close(); });
lb.el.addEventListener("keydown", e => { if (e.key === "ArrowLeft") stepLb(1); if (e.key === "ArrowRight") stepLb(-1); });

/* reasons */
function buildReasons() {
  const g = $("#reasonsGrid");
  g.innerHTML = CONFIG.reasons.map((r, i) => `
    <div class="flip rv" style="--d:${(i % 4) * .08}s" tabindex="0" role="button" aria-label="السبب ${i + 1}">
      <div class="flip-in">
        <div class="flip-f"><svg viewBox="0 0 32 29" aria-hidden="true"><path d="M23.6 0c-3.4 0-6.3 1.9-7.6 4.7C14.7 1.9 11.8 0 8.4 0 3.800 0 0 3.800 0 8.400c0 9.700 16 20.600 16 20.600s16-10.900 16-20.600C32 3.800 28.200 0 23.600 0z"/></svg><em>${i + 1}</em></div>
        <div class="flip-b">${r}</div>
      </div>
    </div>`).join("");
  $$(".flip", g).forEach(f => {
    const t = e => { f.classList.toggle("on"); if (f.classList.contains("on")) { const r = f.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 10); } };
    f.addEventListener("click", t); f.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), t()));
  });
}

/* letter */
function setupLetter() {
  const env = $("#envelope"), paper = $("#paper"), body = $("#letterBody");
  let timer, skip = false;
  env.addEventListener("click", () => {
    env.classList.add("open"); env.setAttribute("aria-expanded", "true");
    const r = env.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    setTimeout(() => { env.classList.add("done"); paper.hidden = false; paper.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }); type(); }, 900);
  });
  function type() {
    const txt = CONFIG.letter; let i = 0; body.textContent = ""; body.classList.add("typing");
    if (reduced) { body.textContent = txt; body.classList.remove("typing"); return; }
    const tick = () => {
      if (skip) i = txt.length;
      body.textContent = txt.slice(0, ++i);
      if (i < txt.length) timer = setTimeout(tick, txt[i - 1] === "\n" ? 260 : 32);
      else body.classList.remove("typing");
    };
    tick();
  }
  paper.addEventListener("click", () => { skip = true; });
}

/* ==========================================================
   Song player (mp3 file OR YouTube) — keeps playing while scrolling
   ========================================================== */
const Player = (() => {
  const a = $("#bgm"), cfg = CONFIG.song || {};
  let kind = null, yt = null, ready = false, poll;
  const fmt = t => isFinite(t) ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0") : "0:00";
  const ui = on => { ["#playBtn", "#musicBtn"].forEach(q => $(q)?.classList.toggle("on", on)); $("#vinyl")?.classList.toggle("on", on); $("#playBtn")?.setAttribute("aria-label", on ? "إيقاف" : "تشغيل"); };
  const isPlaying = () => kind === "audio" ? !a.paused : kind === "yt" && yt && yt.getPlayerState && yt.getPlayerState() === 1;
  const show = () => { if (ready) return; ready = true; $("#song").hidden = false; $("#musicBtn").hidden = false; $("#songTitle").textContent = cfg.title || ""; $("#songArtist").textContent = cfg.artist || ""; };
  function loadYT() {
    if (!cfg.youtubeId || kind) return;
    kind = "yt";
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player("ytp", { videoId: cfg.youtubeId, playerVars: { playsinline: 1, controls: 0, loop: 1, playlist: cfg.youtubeId },
        events: { onReady: () => { yt.setVolume(70); show(); },
                  onStateChange: e => { ui(e.data === 1); clearInterval(poll); if (e.data === 1) poll = setInterval(() => { const d = yt.getDuration(), c = yt.getCurrentTime(); $("#seek").value = d ? c / d * 1000 : 0; $("#tCur").textContent = fmt(c); $("#tDur").textContent = fmt(d); }, 500); } } });
    };
    const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.append(sc);
  }
  if (cfg.file) {
    a.src = cfg.file; a.volume = .7; kind = "audio";
    a.addEventListener("loadedmetadata", () => { show(); $("#tDur").textContent = fmt(a.duration); });
    a.addEventListener("timeupdate", () => { $("#seek").value = a.duration ? a.currentTime / a.duration * 1000 : 0; $("#tCur").textContent = fmt(a.currentTime); });
    a.addEventListener("play", () => ui(true)); a.addEventListener("pause", () => ui(false));
    a.addEventListener("error", () => { kind = null; loadYT(); });
  } else loadYT();
  const toggle = () => {
    if (kind === "audio") a.paused ? a.play().catch(() => {}) : a.pause();
    else if (kind === "yt" && yt) isPlaying() ? yt.pauseVideo() : yt.playVideo();
  };
  return {
    tryPlay() { if (kind === "audio") a.play().catch(() => {}); },
    mount() {
      $("#playBtn").addEventListener("click", toggle); $("#musicBtn").addEventListener("click", toggle);
      $("#seek").addEventListener("input", e => {
        const f = e.target.value / 1000;
        if (kind === "audio" && a.duration) a.currentTime = f * a.duration;
        else if (kind === "yt" && yt) yt.seekTo(f * yt.getDuration(), true);
      });
    }
  };
})();

/* ==========================================================
   "Open when…" letters
   ========================================================== */
function buildOpenWhen() {
  const g = $("#owGrid"), dlg = $("#note");
  g.innerHTML = CONFIG.openWhen.map((o, i) => `<button class="ow rv" style="--d:${(i % 3) * .1}s" data-i="${i}" type="button"><span class="ow-ic"></span><small>افتحيها</small><b>${o.title}</b></button>`).join("");
  $$(".ow", g).forEach(b => b.addEventListener("click", () => {
    const o = CONFIG.openWhen[+b.dataset.i];
    $("#noteT").textContent = o.title + "،"; $("#noteB").textContent = o.text;
    const r = b.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 14);
    dlg.showModal();
  }));
  $("#noteX").onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
}

/* ==========================================================
   Love coupons (remember used ones on this device)
   ========================================================== */
function buildCoupons() {
  const g = $("#couponGrid"); let used = [];
  try { used = JSON.parse(localStorage.getItem("loveCoupons") || "[]"); } catch (e) {}
  g.innerHTML = CONFIG.coupons.map((c, i) => `
    <article class="cp rv ${used.includes(i) ? "used" : ""}" style="--d:${(i % 3) * .1}s">
      <div class="cp-top"><span>COUPON</span><span>♥ ${String(i + 1).padStart(2, "0")}</span></div>
      <h3>${c}</h3>
      <button class="cp-btn" type="button" data-i="${i}">استخدمي الكوبون</button>
      <div class="stamp"><span>تم الاستخدام ♥</span></div>
    </article>`).join("");
  $$(".cp-btn", g).forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.i, card = b.closest(".cp"); card.classList.add("used");
    if (!used.includes(i)) used.push(i);
    try { localStorage.setItem("loveCoupons", JSON.stringify(used)); } catch (e) {}
    const r = card.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 24);
  }));
}

/* ==========================================================
   Season: Christmas gift · New Year countdown · wishes · fireworks · snow
   ========================================================== */
const now0 = new Date();
const isWinter = now0.getMonth() === 11 || (now0.getMonth() === 0 && now0.getDate() <= 10);
function setupSnow() {
  const on = CONFIG.snow === "auto" ? isWinter : !!CONFIG.snow, btn = $("#snowBtn");
  document.body.classList.toggle("xmas", isWinter);
  const set = v => { FX.setSnow(v && !reduced); btn.classList.toggle("on", v); btn.setAttribute("aria-pressed", v); };
  set(on); btn.addEventListener("click", () => set(!btn.classList.contains("on")));
  const gl = $("#garland"), cols = ["#E8566F", "#F0D9A8", "#5CC8A8", "#8EC5FF", "#F4C6D2"];
  gl.innerHTML = Array.from({ length: Math.round(innerWidth / 38) }, (_, i) => `<i style="--c:${cols[i % cols.length]};--dl:${(i % 7) * .35}s"></i>`).join("");
}
function setupSeason() {
  // gift box
  const box = $("#giftBox"), msg = $("#giftMsg");
  box.addEventListener("click", () => {
    if (box.classList.contains("open")) return;
    box.classList.add("open"); box.setAttribute("aria-expanded", "true");
    msg.innerHTML = `<b>${CONFIG.christmas.title}</b>${CONFIG.christmas.text}`; msg.hidden = false; $("#giftHint").hidden = true;
    const r = box.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + 30;
    FX.burst(cx, cy, 50); FX.firework(cx, cy - 60); setTimeout(() => FX.firework(cx - 90, cy - 20), 250); setTimeout(() => FX.firework(cx + 90, cy - 20), 450);
  });
  // wishes
  const target = now0.getMonth() === 0 && now0.getDate() <= 3 ? now0.getFullYear() : now0.getFullYear() + 1;
  $("#nyYear").textContent = target; $("#wishYear").textContent = target;
  $("#wishList").innerHTML = CONFIG.wishes.map(w => `<li><button class="wish rv" type="button"><span class="st" aria-hidden="true">⭐</span><span>${w}</span></button></li>`).join("");
  $$(".wish").forEach(b => b.addEventListener("click", () => {
    b.classList.toggle("on"); if (b.classList.contains("on")) { const r = b.getBoundingClientRect(); FX.burst(r.left + 30, r.top + r.height / 2, 8); }
  }));
  // fireworks
  $("#fwBtn").addEventListener("click", () => {
    for (let i = 0; i < 9; i++) setTimeout(() => FX.firework(innerWidth * (.12 + Math.random() * .76), innerHeight * (.12 + Math.random() * .45)), i * 320);
  });
  // countdown
  const set = (id, v) => { const e = document.getElementById(id); if (e && e.textContent !== String(v)) e.textContent = v; };
  const tick = () => {
    const n = new Date(), ny = new Date(target, 0, 1), d = ny - n, early = n.getMonth() === 0 && n.getDate() <= 3;
    if (early || d <= 0) { ["yD", "yH", "yM", "yS"].forEach(i => set(i, 0)); $("#nyMsg").textContent = `كل سنة وأنتِ حبي وطيبة يا ${CONFIG.her} 🎆`; return; }
    set("yD", Math.floor(d / 864e5)); set("yH", Math.floor(d / 36e5) % 24); set("yM", Math.floor(d / 6e4) % 60); set("yS", Math.floor(d / 1e3) % 60);
    $("#nyMsg").textContent = d < 864e5 ? "آخر يوم في السنة.. وعد مني أختمها معاكي ♥" : "نختم السنة سوا ونبدأ اللي بعدها أقرب";
  };
  tick(); setInterval(tick, 1000);
}

/* counters */
function elapsed(from, to) {
  let y = to.getFullYear() - from.getFullYear(), m = to.getMonth() - from.getMonth(), d = to.getDate() - from.getDate(),
      h = to.getHours() - from.getHours(), mi = to.getMinutes() - from.getMinutes(), s = to.getSeconds() - from.getSeconds();
  if (s < 0) { s += 60; mi--; } if (mi < 0) { mi += 60; h--; } if (h < 0) { h += 24; d--; }
  if (d < 0) { d += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); m--; } if (m < 0) { m += 12; y--; }
  return { y, m, d, h, mi, s };
}
const yrs = n => n === 1 ? "سنة" : n === 2 ? "سنتين" : n + (n <= 10 ? " سنين" : " سنة");
function startCounters() {
  const set = (id, v) => { const e = document.getElementById(id); if (e && e.textContent !== String(v)) e.textContent = v; };
  const label = $("#nextLabel");
  const tick = () => {
    const now = new Date(), t = elapsed(START, now);
    set("cY", t.y); set("cM", t.m); set("cD", t.d); set("cH", t.h); set("cMin", t.mi); set("cS", t.s);
    const days = Math.floor((now - START) / 864e5);
    $("#totalDays").textContent = `يعني ${days.toLocaleString("en")} يوم من الحب، و ${(days * 24).toLocaleString("en")} ساعة معاكي ♥`;
    let next = new Date(now.getFullYear(), CONFIG.date.m - 1, CONFIG.date.d);
    const sameDay = next.toDateString() === now.toDateString();
    if (next <= now && !sameDay) next = new Date(now.getFullYear() + 1, CONFIG.date.m - 1, CONFIG.date.d);
    const diff = sameDay ? 0 : next - now;
    set("nD", Math.floor(diff / 864e5)); set("nH", Math.floor(diff / 36e5) % 24); set("nMin", Math.floor(diff / 6e4) % 60); set("nS", Math.floor(diff / 1e3) % 60);
    label.textContent = sameDay ? "النهاردة ذكرانا.. كل سنة وأنتِ حبي ♥" : `ذكرى ${yrs(next.getFullYear() - CONFIG.date.y)} من الحب — ${CONFIG.date.d} ${CONFIG.monthName} ${next.getFullYear()}`;
  };
  tick(); setInterval(tick, 1000);
}

/* big heart */
function setupHeart() {
  const b = $("#bigHeart"), cnt = $("#heartCount"); let n = 0;
  b.addEventListener("click", () => {
    n++; const r = b.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 22);
    cnt.textContent = n < 5 ? `♥ × ${n}` : `♥ × ${n} — وأنا بحبك أكتر`;
  });
}
