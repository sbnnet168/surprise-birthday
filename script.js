// اسم و متن را اینجا عوض کن
const NAME = "مهدی 👑";
const MESSAGE =
  "📢 خبر فوری: امروز سالروز نصب نسخهٔ اصلی «مهدی» روی کرهٔ زمین است! 🌍✨\n\n🛠️ به‌روزرسانی جدید: یک سال تجربهٔ بیشتر، خوش‌تیپی ارتقایافته 😎 و چند باگ بامزه که هیچ‌وقت درست نمی‌شوند 🐞😂\n\nمهدی جان 🤝 تو همان رفیقی هستی که غصه کنارش نصف 💔➡️❤️ و خنده دو برابر می‌شود 🤣🤣\n\n🎁 آرزوهای امسالت: جیب پر 💰، دل خوش 🌈، تن سالم 💪، سفرهای خفن ✈️🏝️ و موفقیت‌هایی که خودت هم باورت نشود 🚀🏆\n\nمرسی که هستی 🫂 تولدت مبارک قهرمان! 🎂🥳🎉💛";

const $ = (id) => document.getElementById(id);
const show = (a, b) => {
  $(a).classList.add("hidden");
  $(b).classList.remove("hidden");
};
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("name").textContent = NAME;

const teases = [
  "کجا؟ 😏",
  "انکار فایده ندارد",
  "شناسنامه‌ات لو داده!",
  "تقریباً گرفتی‌اش…",
  "باشه، فقط «بله» مانده",
];
let tries = 0;
function dodge() {
  if (tries >= teases.length) return;
  $("tease").textContent = teases[tries++];
  $("no").style.transform =
    `translate(${(Math.random() - 0.5) * 140}px,${(Math.random() - 0.5) * 120}px)`;
  if (tries === teases.length) {
    $("no").style.transform = "";
    $("no").textContent = "بله 😅";
  }
}
$("no").onpointerenter = (e) => {
  if (e.pointerType === "mouse") dodge();
};
$("no").onclick = () => (tries < teases.length ? dodge() : cake());
$("yes").onclick = cake;

let audio,
  voices = [];
function unlock() {
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return;
  audio = audio || new A();
  audio.resume();
}
function song() {
  if (!audio) return;
  voices.forEach((o) => {
    try {
      o.stop();
    } catch (e) {}
  });
  voices = [];
  const G = 392,
    A = 440,
    B = 494,
    C = 523,
    D = 587,
    E = 659,
    F = 698,
    H = 784;
  const notes = [
    [G, 0.75],
    [G, 0.25],
    [A, 1],
    [G, 1],
    [C, 1],
    [B, 2],
    [G, 0.75],
    [G, 0.25],
    [A, 1],
    [G, 1],
    [D, 1],
    [C, 2],
    [G, 0.75],
    [G, 0.25],
    [H, 1],
    [E, 1],
    [C, 1],
    [B, 1],
    [A, 2],
    [F, 0.75],
    [F, 0.25],
    [E, 1],
    [C, 1],
    [D, 1],
    [C, 2],
  ];
  let t = audio.currentTime + 0.1;
  for (const [freq, beats] of notes) {
    const len = beats * 0.5,
      o = audio.createOscillator(),
      g = audio.createGain();
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + len);
    voices.push(o);
    t += len;
  }
}

function cake() {
  unlock();
  show("s1", "s2");
  let left = 3;
  $("candles").innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const b = document.createElement("button");
    b.className = "flex flex-col items-center px-2";
    b.setAttribute("aria-label", "خاموش کردن شمع");
    b.innerHTML =
      '<span class="flame"></span><span class="w-3 h-14 bg-[#ffc93c] rounded mt-1"></span>';
    b.onclick = () => {
      unlock();
      if (b.classList.contains("out")) return;
      b.classList.add("out");
      $("s2").classList.add("shake");
      setTimeout(() => $("s2").classList.remove("shake"), 900);
      if (!--left) setTimeout(party, 800);
    };
    $("candles").append(b);
  }
}

function party() {
  show("s2", "s3");
  song();
  [0, 400, 800, 1300, 1800].forEach((t) => setTimeout(() => boom(), t));
  const chars = Array.from(MESSAGE.split(" "));
  let i = 0;
  const timer = setInterval(() => {
    $("letter").textContent += chars[i++] + " ";
    if (i >= chars.length) clearInterval(timer);
  }, 140);
}

const cv = $("c"),
  x = cv.getContext("2d");
let parts = [],
  running = false;
const size = () => {
  cv.width = innerWidth;
  cv.height = innerHeight;
};
addEventListener("resize", size);
size();
function boom(
  px = cv.width * (0.15 + Math.random() * 0.7),
  py = cv.height * (0.1 + Math.random() * 0.45),
) {
  if (calm) return;
  const icons = ["🎈", "💛", "✨", "🎉"];
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * 6.28,
      v = 2 + Math.random() * 6;
    parts.push({
      x: px,
      y: py,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 90,
      col: ["#ff4f79", "#ffc93c", "#7b5cff", "#4de1c1"][i % 4],
      icon: i % 14 ? "" : icons[((i / 14) % 4) | 0],
    });
  }
  if (!running) {
    running = true;
    draw();
  }
}
function draw() {
  x.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter((p) => p.life-- > 0);
  for (const p of parts) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.09;
    p.vx *= 0.98;
    x.globalAlpha = Math.min(1, p.life / 30);
    if (p.icon) {
      x.font = "28px serif";
      x.fillText(p.icon, p.x, p.y);
    } else {
      x.fillStyle = p.col;
      x.fillRect(p.x, p.y, 7, 7);
    }
  }
  if (parts.length) requestAnimationFrame(draw);
  else running = false;
}
$("replay").onclick = () => {
  unlock();
  song();
};
$("more").onclick = () => {
  boom();
  boom();
};
addEventListener("pointerdown", (e) => {
  if (!$("s3").classList.contains("hidden")) boom(e.clientX, e.clientY);
});
