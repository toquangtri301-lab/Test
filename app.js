const COUNTDOWN_SECONDS = 5;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 52;

const state = {
  mode: "vocab",
  level: "all",
  index: 0,
  playing: false,
  auto: true,
  repeatSlow: true,
  shuffle: false,
  phase: "meaning",
  activeList: [],
  queue: [],
  timeoutIds: [],
  voices: [],
  audioPrimed: false
};

const els = {
  tabs: [...document.querySelectorAll(".tab")],
  levelSelect: document.getElementById("levelSelect"),
  meaning: document.getElementById("meaning"),
  timerWrap: document.getElementById("timerWrap"),
  timerText: document.getElementById("timerText"),
  timerProgress: document.getElementById("timerProgress"),
  revealWrap: document.getElementById("revealWrap"),
  hanzi: document.getElementById("hanzi"),
  pinyin: document.getElementById("pinyin"),
  playBtn: document.getElementById("playBtn"),
  nextBtn: document.getElementById("nextBtn"),
  prevBtn: document.getElementById("prevBtn"),
  autoBtn: document.getElementById("autoBtn"),
  repeatBtn: document.getElementById("repeatBtn"),
  shuffleBtn: document.getElementById("shuffleBtn")
};

function getVoices() {
  const voices = speechSynthesis.getVoices();
  state.voices = voices.filter((voice) => /zh|cmn|Chinese/i.test(`${voice.lang} ${voice.name}`));
}

function pickVoice() {
  if (!state.voices.length) return null;
  return (
    state.voices.find((voice) => /^zh-CN/i.test(voice.lang)) ||
    state.voices.find((voice) => /^zh/i.test(voice.lang)) ||
    state.voices[0]
  );
}

function normalizeList() {
  const source = APP_DATA[state.mode] || [];
  const filtered = state.level === "all"
    ? source
    : source.filter((item) => String(item.level) === String(state.level));

  const list = [...filtered];
  state.activeList = state.shuffle ? shuffleArray(list) : list;

  if (!state.activeList.length) {
    state.activeList = [{ vi: "Chưa có dữ liệu", zh: "—", pinyin: "—" }];
  }

  if (state.index >= state.activeList.length) {
    state.index = 0;
  }
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function currentItem() {
  return state.activeList[state.index] || state.activeList[0];
}

function clearAllTimers() {
  state.timeoutIds.forEach((id) => clearTimeout(id));
  state.timeoutIds = [];
  speechSynthesis.cancel();
}

function setPlayButton() {
  els.playBtn.textContent = state.playing ? "❚❚" : "▶";
}

function setChipStates() {
  els.autoBtn.classList.toggle("is-on", state.auto);
  els.autoBtn.setAttribute("aria-pressed", String(state.auto));
  els.repeatBtn.classList.toggle("is-on", state.repeatSlow);
  els.repeatBtn.setAttribute("aria-pressed", String(state.repeatSlow));
  els.shuffleBtn.classList.toggle("is-on", state.shuffle);
  els.shuffleBtn.setAttribute("aria-pressed", String(state.shuffle));
}

function renderMeaningPhase(secondsLeft = COUNTDOWN_SECONDS) {
  const item = currentItem();
  state.phase = "meaning";
  els.meaning.textContent = item.vi;
  els.revealWrap.classList.add("hidden");
  els.timerWrap.classList.remove("hidden");
  els.timerText.textContent = secondsLeft;
  const progress = ((COUNTDOWN_SECONDS - secondsLeft) / COUNTDOWN_SECONDS) * TIMER_CIRCUMFERENCE;
  els.timerProgress.style.strokeDasharray = `${TIMER_CIRCUMFERENCE}`;
  els.timerProgress.style.strokeDashoffset = `${progress}`;
}

function renderRevealPhase() {
  const item = currentItem();
  state.phase = "reveal";
  els.timerWrap.classList.add("hidden");
  els.revealWrap.classList.remove("hidden");
  els.hanzi.textContent = item.zh;
  els.pinyin.textContent = item.pinyin;
}

function queueTimeout(fn, delay) {
  const id = setTimeout(fn, delay);
  state.timeoutIds.push(id);
}

function speakOnce(text, rate = 1) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis || !text || text === "—") {
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;
    const selectedVoice = pickVoice();
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    speechSynthesis.speak(utterance);
  });
}

async function speakTwice() {
  const item = currentItem();
  if (!state.playing) return;

  if (!state.audioPrimed) {
    state.audioPrimed = true;
  }

  await speakOnce(item.zh, 1);
  if (!state.playing) return;

  if (state.repeatSlow) {
    await new Promise((resolve) => setTimeout(resolve, 420));
    await speakOnce(item.zh, 0.7);
  }
}

async function runCycle() {
  clearAllTimers();
  renderMeaningPhase(COUNTDOWN_SECONDS);

  for (let second = COUNTDOWN_SECONDS - 1, tick = 1; second >= 0; second -= 1, tick += 1) {
    queueTimeout(() => {
      if (state.phase !== "meaning") return;
      if (second > 0) {
        renderMeaningPhase(second);
      } else {
        renderRevealPhase();
        speakTwice().then(() => {
          if (state.playing && state.auto) {
            queueTimeout(() => nextItem(true), 1200);
          }
        });
      }
    }, tick * 1000);
  }
}

function renderIdle() {
  clearAllTimers();
  renderMeaningPhase(COUNTDOWN_SECONDS);
  setPlayButton();
}

function restartCycle() {
  normalizeList();
  if (state.playing) {
    runCycle();
  } else {
    renderIdle();
  }
}

function nextItem(fromAuto = false) {
  if (!state.activeList.length) return;
  state.index = (state.index + 1) % state.activeList.length;
  restartCycle();
  if (!fromAuto) {
    primeAudio();
  }
}

function prevItem() {
  if (!state.activeList.length) return;
  state.index = (state.index - 1 + state.activeList.length) % state.activeList.length;
  restartCycle();
  primeAudio();
}

function togglePlay() {
  state.playing = !state.playing;
  setPlayButton();
  if (state.playing) {
    primeAudio();
    runCycle();
  } else {
    renderIdle();
  }
}

function primeAudio() {
  if (!window.speechSynthesis) return;
  const utterance = new SpeechSynthesisUtterance("");
  utterance.volume = 0;
  speechSynthesis.speak(utterance);
  speechSynthesis.cancel();
}

function setMode(mode) {
  state.mode = mode;
  state.index = 0;
  els.tabs.forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  restartCycle();
}

els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => setMode(tab.dataset.mode));
});

els.levelSelect.addEventListener("change", (e) => {
  state.level = e.target.value;
  state.index = 0;
  restartCycle();
});

els.playBtn.addEventListener("click", togglePlay);
els.nextBtn.addEventListener("click", () => nextItem(false));
els.prevBtn.addEventListener("click", prevItem);

els.autoBtn.addEventListener("click", () => {
  state.auto = !state.auto;
  setChipStates();
});

els.repeatBtn.addEventListener("click", () => {
  state.repeatSlow = !state.repeatSlow;
  setChipStates();
});

els.shuffleBtn.addEventListener("click", () => {
  state.shuffle = !state.shuffle;
  state.index = 0;
  setChipStates();
  restartCycle();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.playing) {
    state.playing = false;
    renderIdle();
    setPlayButton();
  }
});

window.speechSynthesis?.addEventListener?.("voiceschanged", getVoices);
getVoices();
normalizeList();
setChipStates();
renderIdle();
