const SAVE_KEY = "neon-bay-after-hours-v1";
const WORLD = { width: 3200, height: 2520 };
const W = 1100;
const H = 680;

const CHARACTERS = {
  yuna: { name: "한유나", role: "도주 운전수", initials: "Y", color: "#ef7892", hp: 110, speed: 1.15, damage: 1, text: "차량 가속과 조작이 뛰어납니다." },
  tae: { name: "강태오", role: "거리 해결사", initials: "T", color: "#78cbd2", hp: 135, speed: 1, damage: 1.24, text: "체력이 높고 사격 피해가 강합니다." },
};

const MISSIONS = [
  { id: "m1", title: "프롤로그: 돌아온 밤", district: "LITTLE HAVANA", kind: "collect", target: [545, 460], objective: "부두 창고에서 가방을 회수해.", story: "세 해 만에 돌아온 네온 베이. 공항에서 나오자마자 모르는 번호로 전화가 걸려왔다. “유나야, 아직 네 차 키 가지고 있지?”", reward: 180, xp: 70, detail: "연락책 마르코가 맡겨둔 가방을 부두 창고에서 찾아라." },
  { id: "m2", title: "옛 친구, 새 빚", district: "SOUTH BEACH", kind: "drive", target: [1545, 460], objective: "마르코를 만나러 해안가로 가.", story: "마르코는 반가운 표정으로 웃었지만, 그의 뒤에 서 있는 낯선 남자들은 웃지 않았다. 빚은 이자와 함께 불어나 있었다.", reward: 240, xp: 90, detail: "차를 구해 마르코의 해안가 식당까지 운전해." },
  { id: "m3", title: "주차장 협상", district: "ARTS DISTRICT", kind: "combat", target: [2045, 880], objective: "주차장에 있는 사채업자들을 처리해.", story: "협상은 짧았다. 상대는 숫자를 불렀고, 태오는 문을 잠갔다. 그 순간 주차장 불이 하나씩 꺼지기 시작했다.", reward: 360, xp: 130, detail: "불법 주차장에 숨어 있는 위협을 모두 제압해." },
  { id: "m4", title: "해안선의 유령", district: "OCEAN DRIVE", kind: "race", target: [1045, 880], objective: "체크포인트 5곳을 순서대로 통과해.", story: "이 도시에서는 속도가 명함이다. 오래된 친구 루시아가 밤의 해안도로에서 환영식을 준비했다.", reward: 520, xp: 170, detail: "차에 올라타 해안도로 불법 레이스에서 우승해." },
  { id: "m5", title: "잃어버린 원본", district: "LITTLE HAVANA", kind: "collect", target: [250, 1690], objective: "세탁소 뒤편에서 서류를 찾아.", story: "마르코의 장부에는 빚보다 더 위험한 이름들이 적혀 있었다. 원본이 사라지기 전에 누군가 먼저 움직였다.", reward: 400, xp: 150, detail: "오래된 세탁소에 숨겨둔 장부 원본을 회수해." },
  { id: "m6", title: "불 꺼진 모텔", district: "MIRAGE PARK", kind: "combat", target: [1545, 1720], objective: "모텔 방에 들어가 증인을 데리고 나와.", story: "증인은 창문에 흰 수건을 걸기로 했다. 도착했을 때 모든 방의 불이 꺼져 있었다. 약속은 아직 유효할까?", reward: 540, xp: 185, detail: "모텔을 포위한 적들을 뚫고 증인을 구출해." },
  { id: "m7", title: "블루 라이트", district: "DOWNTOWN", kind: "escape", target: [2545, 880], objective: "경찰의 수색망을 벗어나.", story: "총성이 울렸고 도시 전체가 파랗고 빨간 불빛으로 물들었다. 태오는 숨을 고르며 말했다. “이번엔 네가 운전해.”", reward: 650, xp: 210, detail: "수배 단계가 사라질 때까지 추격을 따돌려." },
  { id: "m8", title: "파도 아래", district: "PORT AZUL", kind: "collect", target: [2545, 1720], objective: "컨테이너 안의 휴대폰을 가져와.", story: "컨테이너 속 휴대폰에는 항구의 모든 거래가 녹음되어 있었다. 잠금화면에는 낯익은 가족사진이 떠 있었다.", reward: 720, xp: 240, detail: "항구에 도착해 증거가 든 휴대폰을 회수해." },
  { id: "m9", title: "검은 세단", district: "PORT AZUL", kind: "combat", target: [2545, 2140], objective: "검은 세단을 지키는 경호원을 제압해.", story: "세단 안에는 도시의 절반을 움직이는 계좌가 있었다. 차가 항구를 빠져나가면 모든 흔적이 사라진다.", reward: 850, xp: 280, detail: "항구 끝의 경호팀을 제압하고 세단을 확보해." },
  { id: "m10", title: "아무도 모르는 길", district: "MIRAGE PARK", kind: "race", target: [545, 2140], objective: "골목 체크포인트 6곳을 통과해.", story: "루시아는 경찰 무전 주파수를 건넸다. “이 길을 아는 사람은 우리뿐이야. 그러니까 지면 안 돼.”", reward: 920, xp: 300, detail: "도시 남쪽의 골목길을 가로지르는 타임어택 레이스." },
  { id: "m11", title: "마지막 파티", district: "STAR ISLAND", kind: "combat", target: [2545, 460], objective: "펜트하우스의 보안팀을 무력화해.", story: "유리 벽 너머로 도시가 반짝였다. 이 파티의 손님들은 뉴스에서만 보던 사람들이었다. 어느 순간, 음악이 멈췄다.", reward: 1200, xp: 350, detail: "파티에 잠입해 증거를 확보하고 보안팀을 무력화해." },
  { id: "m12", title: "새벽의 출구", district: "VICE COAST", kind: "escape", target: [2545, 460], objective: "해 뜨기 전 도시 경계를 벗어나.", story: "유나는 키를 꽂았다. 태오가 조수석에 앉고, 마르코는 뒷좌석에서 마지막으로 도시를 바라봤다. “다 끝나면 어디로 갈까?”", reward: 2500, xp: 600, detail: "마지막 추격을 따돌리고 도시 북쪽의 다리까지 달려." },
];

const SIDE_JOBS = [
  { id: "delivery", name: "야간 배송", text: "봉투를 지정된 주소까지 배달해. 질문은 받지 않는다.", kind: "drive", target: [1545, 1300], reward: 170, xp: 55 },
  { id: "bounty", name: "현상 수배", text: "해안가에 숨어 있는 경쟁 조직원을 찾아 제압해.", kind: "combat", target: [450, 970], reward: 250, xp: 80 },
  { id: "street-race", name: "불법 레이스", text: "차를 몰고 체크포인트를 빠르게 통과해.", kind: "race", target: [2700, 1120], reward: 320, xp: 95 },
  { id: "repo", name: "차량 회수", text: "빚쟁이가 숨겨둔 차를 찾아 차고로 가져와.", kind: "collect", target: [545, 2140], reward: 200, xp: 65 },
];

const VEHICLES = {
  compact: { name: "Cavalry Compact", type: "쿠페", color: "#d5798b", maxSpeed: 310, accel: 205, turn: 2.2, price: 0 },
  muscle: { name: "Dorado V8", type: "머슬카", color: "#d4a15f", maxSpeed: 360, accel: 178, turn: 1.65, price: 850 },
  sport: { name: "Tempesta GT", type: "스포츠카", color: "#75c3ca", maxSpeed: 415, accel: 228, turn: 2.5, price: 1850 },
  offroad: { name: "Marsh Runner", type: "오프로드", color: "#91a076", maxSpeed: 300, accel: 193, turn: 2, price: 1200 },
};

const DISTRICTS = [
  { name: "LITTLE HAVANA", minX: 0, maxX: 850, minY: 0, maxY: 900 },
  { name: "SOUTH BEACH", minX: 850, maxX: 1750, minY: 0, maxY: 900 },
  { name: "DOWNTOWN", minX: 1750, maxX: 3200, minY: 0, maxY: 900 },
  { name: "ARTS DISTRICT", minX: 850, maxX: 2200, minY: 900, maxY: 1650 },
  { name: "PORT AZUL", minX: 2200, maxX: 3200, minY: 900, maxY: 2520 },
  { name: "MIRAGE PARK", minX: 0, maxX: 2200, minY: 1650, maxY: 2520 },
  { name: "STAR ISLAND", minX: 1750, maxX: 3200, minY: 0, maxY: 600 },
];

function emptyState() {
  return {
    version: 1, started: false, character: "yuna", x: 545, y: 460, angle: 0,
    health: 100, armor: 0, ammo: 90, cash: 420, level: 1, xp: 0, rep: 0,
    dodgeCooldown: 0, invulnerable: 0,
    completed: [], sideCompleted: [], sideCount: {}, mission: null, currentSide: null,
    wanted: 0, heatTimer: 0, inVehicle: null, ownedCars: ["compact"], cars: [],
    bullets: [], enemies: [], police: [], civilians: [], particles: [],
    phoneOpen: false, phoneTab: "jobs", toast: "", toastUntil: 0,
    dayTime: .12, worldElapsed: 0, missionFlash: 0, saveClock: 0, lastCrime: 0,
    camera: { x: 0, y: 0 }, selectedJob: null,
  };
}

let saved = null;
try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); } catch { /* local storage is optional */ }
let state = saved?.version === 1 && saved.started ? { ...emptyState(), ...saved } : emptyState();
let keys = new Set();
let frame = 0;
let lastFrame = 0;
let canvas, ctx, minimap, miniCtx;
let camera = { x: 0, y: 0 };
let mouseWorld = { x: 500, y: 300 };
let phoneTab = "jobs";
let phoneOpen = false;
let toastTimeout = 0;

const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const cityCanvas = document.querySelector("#city-canvas");
canvas = cityCanvas;
ctx = canvas.getContext("2d");
minimap = document.querySelector("#minimap");
miniCtx = minimap.getContext("2d");

let buildings = [];
let parks = [];
const CITY_COLORS = ["#706f67", "#827c70", "#686d68", "#77736f", "#8b8173", "#626970", "#77786d"];
const hash = (x, y) => {
  let n = (x * 374761393 + y * 668265263) ^ 0x5bd1e995;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
};

function buildCity() {
  buildings = [];
  parks = [];
  for (let col = 0; col < 7; col += 1) {
    for (let row = 0; row < 6; row += 1) {
      const bx = col * 500 + 104;
      const by = row * 420 + 102;
      if (hash(col, row) > .84) {
        parks.push({ x: bx, y: by, w: 350, h: 280, name: ["PALM PARK", "BAY GARDENS", "COMMUNITY FIELD"][(col + row) % 3] });
        continue;
      }
      for (let part = 0; part < 3; part += 1) {
        const x = bx + (part === 0 ? 0 : part === 1 ? 185 : 75);
        const y = by + (part === 2 ? 155 : 0);
        const w = part === 0 ? 150 + hash(col + 3, row + 4) * 25 : part === 1 ? 150 + hash(col + 9, row + 2) * 18 : 235;
        const h = part === 2 ? 102 + hash(col + 7, row + 13) * 20 : 135 + hash(col + 6, row + 5) * 40;
        if (x + w < WORLD.width - 70 && y + h < WORLD.height - 70) {
          buildings.push({ x, y, w, h, color: CITY_COLORS[Math.floor(hash(col * 3 + part, row) * CITY_COLORS.length)], id: `${col}-${row}-${part}`, roof: hash(col, row + part) });
        }
      }
    }
  }
}
buildCity();

function createActors() {
  state.cars = [
    makeCar("c0", "compact", 620, 460, .08, true),
    makeCar("t1", "muscle", 610, 845, 1.5, false),
    makeCar("t2", "compact", 1045, 460, 0, false),
    makeCar("t3", "sport", 2045, 1300, 1.57, false),
    makeCar("t4", "offroad", 2545, 2140, 3.1, false),
    makeCar("t5", "compact", 880, 2130, -1.57, false),
    makeCar("t6", "muscle", 2045, 460, 3.14, false),
  ];
  for (let i = 0; i < 12; i += 1) {
    const horizontal = i % 2 === 0;
    const car = makeCar(`traffic-${i}`, ["compact", "muscle", "offroad"][i % 3],
      horizontal ? 120 + hash(i, 30) * 2750 : 44 + Math.floor(hash(i, 31) * 6) * 500,
      horizontal ? 39 + Math.floor(hash(i, 32) * 6) * 420 : 90 + hash(i, 33) * 2250,
      horizontal ? (i % 4 === 0 ? Math.PI : 0) : (i % 4 === 1 ? -Math.PI / 2 : Math.PI / 2), false);
    car.traffic = true;
    car.speed = 42 + hash(i, 34) * 28;
    state.cars.push(car);
  }
  state.civilians = Array.from({ length: 30 }, (_, i) => ({
    id: `civ-${i}`, x: 110 + hash(i, 2) * 2850, y: Math.floor(hash(i, 8) * 6) * 420 + 18 + hash(i, 18) * 42,
    angle: hash(i, 11) * Math.PI * 2, speed: 15 + hash(i, 4) * 20,
    alive: true, color: ["#c58a78", "#8b9a9b", "#aa986d", "#b1a5a0", "#718886"][i % 5],
  }));
}

function makeCar(id, model, x, y, angle, owned) {
  const spec = VEHICLES[model];
  return { id, model, name: spec.name, x, y, angle, speed: 0, owned, color: spec.color, health: 100 };
}

function currentMissionDef() {
  if (state.mission?.type === "side") return SIDE_JOBS.find((job) => job.id === state.mission.id);
  return MISSIONS.find((mission) => mission.id === state.mission?.id);
}

function nextMission() {
  return MISSIONS.find((mission) => !state.completed.includes(mission.id)) || null;
}

function missionTarget() {
  if (state.mission?.checkpointIndex !== undefined && state.mission.type === "race" && state.mission.phase === "race") {
    return state.mission.checkpoints[state.mission.checkpointIndex];
  }
  const mission = currentMissionDef();
  return mission?.target || null;
}

function getDistrict(x = state.x, y = state.y) {
  return DISTRICTS.find((district) => x >= district.minX && x < district.maxX && y >= district.minY && y < district.maxY)?.name || "VICE COAST";
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    const label = document.querySelector("#save-label");
    if (label) label.textContent = "저장됨";
  } catch {
    const label = document.querySelector("#save-label");
    if (label) label.textContent = "저장 불가";
  }
}

function toast(message, duration = 2400) {
  state.toast = message;
  state.toastUntil = performance.now() + duration;
  const node = document.querySelector("#toast");
  if (node) {
    node.textContent = message;
    node.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => node.classList.remove("visible"), duration);
  }
}

function startGame() {
  state.started = true;
  state.x = 545; state.y = 460; state.angle = 0;
  state.health = CHARACTERS[state.character].hp;
  state.armor = 0; state.ammo = 90; state.cash = 420;
  state.dodgeCooldown = 0; state.invulnerable = 0;
  state.level = 1; state.xp = 0; state.rep = 0;
  state.completed = []; state.sideCompleted = []; state.sideCount = {};
  state.mission = null; state.currentSide = null;
  state.wanted = 0; state.heatTimer = 0; state.inVehicle = null;
  state.ownedCars = ["compact"]; state.bullets = []; state.enemies = []; state.police = []; state.particles = [];
  state.phoneOpen = false; state.dayTime = .12; state.worldElapsed = 0;
  createActors();
  startScreen.hidden = true;
  gameScreen.hidden = false;
  renderHud();
  save();
  toast("네온 베이에 온 걸 환영해. 휴대폰에서 첫 일을 확인해.", 4300);
  lastFrame = performance.now();
  frame = requestAnimationFrame(gameLoop);
}

function resumeGame() {
  startScreen.hidden = true;
  gameScreen.hidden = false;
  if (!state.cars?.length) createActors();
  state.phoneOpen = false;
  phoneOpen = false;
  renderHud();
  renderPhone();
  lastFrame = performance.now();
  frame = requestAnimationFrame(gameLoop);
}

function renderHud() {
  const character = CHARACTERS[state.character];
  const health = Math.max(0, Math.min(100, (state.health / maxHealth()) * 100));
  document.querySelector("#player-avatar").textContent = character.initials;
  document.querySelector("#player-avatar").style.background = `linear-gradient(145deg,${character.color},#87475e)`;
  document.querySelector("#player-name").textContent = character.name;
  document.querySelector("#player-role").textContent = character.role;
  document.querySelector("#player-level").textContent = String(state.level).padStart(2, "0");
  document.querySelector("#xp-label").textContent = `${state.xp} / ${levelThreshold(state.level)} XP`;
  document.querySelector("#xp-fill").style.width = `${(state.xp / levelThreshold(state.level)) * 100}%`;
  document.querySelector("#health-fill").style.width = `${health}%`;
  document.querySelector("#health-value").textContent = Math.ceil(state.health);
  document.querySelector("#armor-fill").style.width = `${Math.min(100, state.armor)}%`;
  document.querySelector("#armor-value").textContent = Math.ceil(state.armor);
  document.querySelector("#cash-value").textContent = state.cash.toLocaleString("en-US");
  const wantedCount = Math.ceil(state.wanted);
  document.querySelector("#wanted-stars").textContent = "★".repeat(wantedCount) + "☆".repeat(5 - wantedCount);
  document.querySelector("#district-label").textContent = getDistrict();
  document.querySelector("#clock-label").textContent = clockString();
  const mission = currentMissionDef();
  document.querySelector("#job-title").textContent = mission?.title || "오늘 밤의 첫 일";
  document.querySelector("#job-description").textContent = mission?.objective || mission?.detail || "휴대폰을 열고 첫 의뢰를 받아.";
  const target = missionTarget();
  const distance = target ? Math.round(Math.hypot(target[0] - state.x, target[1] - state.y)) : null;
  const race = state.mission?.phase === "race";
  document.querySelector("#job-distance").textContent = race
    ? `CP ${state.mission.checkpointIndex + 1}/${state.mission.checkpoints.length} · ${Math.ceil(state.mission.raceTimer)}초`
    : target ? `${getDistrict(target[0], target[1])} · ${distance} m` : "휴대폰에서 의뢰 확인";
  document.querySelector("#vehicle-hud").hidden = !state.inVehicle;
  if (state.inVehicle) {
    const car = state.cars.find((vehicle) => vehicle.id === state.inVehicle);
    document.querySelector("#vehicle-hud").querySelector("b").textContent = car?.name || "VEHICLE";
    document.querySelector("#speed-value").textContent = Math.round(Math.abs(car?.speed || 0) * .34);
  }
  drawMinimap();
}

function levelThreshold(level) { return 140 + level * 65; }
function maxHealth() { return CHARACTERS[state.character].hp + Math.max(0, state.level - 1) * 7; }
function clockString() {
  const hours = Math.floor((state.dayTime % 1) * 24);
  const mins = Math.floor((((state.dayTime % 1) * 24) % 1) * 60);
  return `${String(hours % 12 || 12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
}

function renderPhone() {
  const panel = document.querySelector("#phone-panel");
  if (!phoneOpen) { panel.hidden = true; panel.innerHTML = ""; return; }
  panel.hidden = false;
  const tabs = [["jobs", "일거리"], ["garage", "차고"], ["shop", "상점"], ["stats", "인물"], ["map", "도시 지도"]];
  let content = "";
  if (phoneTab === "jobs") content = renderJobs();
  if (phoneTab === "garage") content = renderGarage();
  if (phoneTab === "shop") content = renderShop();
  if (phoneTab === "stats") content = renderStats();
  if (phoneTab === "map") content = renderMapPanel();
  panel.innerHTML = `
    <header class="phone-header"><div><small>NEON BAY · PERSONAL</small><h2>휴대폰</h2></div><button class="close-phone" data-action="close-phone">×</button></header>
    <nav class="phone-tabs">${tabs.map(([id, label]) => `<button class="phone-tab ${phoneTab === id ? "active" : ""}" data-action="phone-tab" data-id="${id}">${label}</button>`).join("")}</nav>
    ${content}<p class="phone-close-note">ESC 또는 × 를 눌러 닫기</p>`;
}

function renderJobs() {
  const next = nextMission();
  const story = MISSIONS.map((mission, index) => {
    const done = state.completed.includes(mission.id);
    const available = mission === next;
    const locked = !done && !available;
    return `<article class="phone-job ${available ? "selected" : ""} ${done ? "done" : ""}"><small>STORY ${String(index + 1).padStart(2, "0")} · ${mission.district}</small><strong>${mission.title}</strong><p>${mission.detail}</p><button data-action="accept-main" data-id="${mission.id}" ${locked ? "disabled" : ""}>${done ? "완료" : locked ? "이전 의뢰 완료 필요" : state.mission?.id === mission.id ? "현재 진행 중" : "의뢰 받기　↗"}</button></article>`;
  }).join("");
  const side = SIDE_JOBS.map((job) => {
    const count = state.sideCount[job.id] || 0;
    return `<article class="phone-job"><small>SIDE JOB · REPEATABLE</small><strong>${job.name}</strong><p>${job.text}</p><button data-action="accept-side" data-id="${job.id}">수락 · $${job.reward}</button><span class="side-count">완료 ${count}회</span></article>`;
  }).join("");
  return `<p class="phone-intro">오래된 번호에서 새 메시지가 왔다. 메인 스토리는 순서대로 열리고, 부업은 몇 번이고 다시 할 수 있어.</p><div class="phone-section-label">THE MAIN STORY · ${state.completed.length} / 12</div>${story}<div class="phone-section-label">SIDE HUSTLES · 반복 가능</div>${side}`;
}

function renderGarage() {
  return `<p class="phone-intro">차는 도시 어디서든 탈 수 있어. 새 차를 사면 현재 위치 근처로 가져올 수 있다.</p>${Object.entries(VEHICLES).map(([id, car]) => {
    const owned = state.ownedCars.includes(id);
    return `<div class="garage-item"><div><strong>${car.name}</strong><small>${car.type} · 최고속도 ${Math.round(car.maxSpeed * .34)} MPH</small></div><button data-action="${owned ? "spawn-car" : "buy-car"}" data-id="${id}" ${!owned && state.cash < car.price ? "disabled" : ""}>${owned ? "차량 호출" : `$${car.price} 구매`}</button></div>`;
  }).join("")}<p class="phone-intro">도시에서 남의 차를 가져가면 수배 단계가 오를 수 있어.</p>`;
}

function renderShop() {
  const offers = [
    ["ammo", "권총 탄약", "탄약 45발 보충", 70],
    ["armor", "방탄 조끼", "방어력 50 회복", 120],
    ["medkit", "응급 치료", "생명력 55 회복", 90],
  ];
  return `<p class="phone-intro">24시간 편의점. 계산은 현금으로만 받습니다.</p>${offers.map(([id, name, text, price]) => `<div class="shop-item"><div><strong>${name}</strong><small>${text}</small></div><button data-action="buy" data-id="${id}" ${state.cash < price ? "disabled" : ""}>$${price}</button></div>`).join("")}`;
}

function renderStats() {
  const character = CHARACTERS[state.character];
  return `<p class="phone-intro">두 사람은 각자 다른 방식으로 이 도시에서 살아남는다. Tab 키로 전환할 수 있다.</p>${Object.entries(CHARACTERS).map(([id, person]) => `<div class="garage-item"><div><strong>${person.name} · ${person.role}</strong><small>${person.text} 기본 체력 ${person.hp}</small></div><button data-action="select-character" data-id="${id}" ${state.character === id ? "disabled" : ""}>${state.character === id ? "현재 인물" : "전환"}</button></div>`).join("")}<div class="phone-section-label">CAREER</div><div class="garage-item"><div><strong>평판 레벨 ${state.level}</strong><small>경험치 ${state.xp} / ${levelThreshold(state.level)}</small></div><strong>${state.rep} REP</strong></div><div class="garage-item"><div><strong>도시에서 완료한 의뢰</strong><small>메인 ${state.completed.length}/12 · 부업 ${Object.values(state.sideCount).reduce((a,b)=>a+b,0)}회</small></div><strong>$${state.cash.toLocaleString()}</strong></div>`;
}

function renderMapPanel() {
  return `<p class="phone-intro">네온 베이 · 베이 카운티<br />해안선을 따라 여섯 개의 동네가 이어진다. 분홍 표식은 현재 목표.</p><div class="district-list">${DISTRICTS.map((district) => `<div><span>⌖</span><strong>${district.name}</strong><small>${state.x >= district.minX && state.x < district.maxX && state.y >= district.minY && state.y < district.maxY ? "현재 위치" : "OPEN CITY"}</small></div>`).join("")}</div><div class="phone-section-label">현재 목표</div><p class="phone-intro">${currentMissionDef()?.detail || "휴대폰에서 첫 의뢰를 수락해."}</p>`;
}

function acceptMission(missionId, isSide = false) {
  const mission = isSide ? SIDE_JOBS.find((job) => job.id === missionId) : MISSIONS.find((job) => job.id === missionId);
  if (!mission) return;
  if (!isSide && mission !== nextMission()) {
    if (!state.completed.includes(missionId)) return;
    toast("이미 완료한 의뢰야.");
    return;
  }
  state.mission = {
    id: mission.id, type: isSide ? "side" : "main", phase: "navigate", target: [...mission.target],
    checkpoints: [], checkpointIndex: 0, escapeTimer: 0, combatStarted: false,
  };
  state.currentSide = isSide ? mission.id : null;
  phoneOpen = false;
  state.phoneOpen = false;
  renderPhone();
  toast(`의뢰 수락: ${mission.title} · GPS에 목적지를 표시했어.`);
  save();
  renderHud();
}

function sideMission() { return SIDE_JOBS.find((job) => job.id === state.mission?.id); }

function acceptSideMission(id) {
  if (state.mission) { toast("진행 중인 의뢰를 먼저 마쳐."); return; }
  acceptMission(id, true);
}

function acceptMainMission(id) {
  if (state.mission) { toast("진행 중인 의뢰를 먼저 마쳐."); return; }
  acceptMission(id, false);
}

function missionData() {
  return state.mission?.type === "side" ? sideMission() : MISSIONS.find((mission) => mission.id === state.mission?.id);
}

function interact() {
  if (phoneOpen) { closePhone(); return; }
  if (state.inVehicle) { exitVehicle(); return; }
  const car = nearestCar(52);
  if (car) { enterVehicle(car); return; }
  const mission = missionData();
  if (!mission || !state.mission) { toast("휴대폰을 열어 일거리를 받아."); return; }
  const target = missionTarget();
  if (!target || Math.hypot(state.x - target[0], state.y - target[1]) > 88) { toast("GPS 목적지까지 조금 더 가야 해."); return; }
  if (mission.kind === "combat" && !state.mission.combatStarted) {
    startMissionFight();
    return;
  }
  if (mission.kind === "escape" && state.mission.phase === "navigate") {
    state.mission.phase = "escape";
    state.mission.escapeTimer = 26;
    raiseWanted(3, "임무 중 경찰과 마주쳤다.");
    toast("수배 3단계! 시야에서 벗어나 추격을 따돌려.");
    save();
    return;
  }
  if (["collect", "drive"].includes(mission.kind) || mission.kind === "combat" || mission.kind === "escape") finishMission();
}

function startMissionFight() {
  if (state.mission.combatStarted) return;
  state.mission.combatStarted = true;
  state.mission.phase = "combat";
  const count = state.mission.id === "m11" ? 6 : state.mission.id === "m9" ? 5 : 4;
  state.enemies = Array.from({ length: count }, (_, i) => ({
    id: `enemy-${i}`, x: state.x + (i % 2 ? -1 : 1) * (115 + Math.random() * 115),
    y: state.y + (Math.random() - .5) * 300, hp: state.level * 28 + 55, maxHp: state.level * 28 + 55,
    speed: 39 + Math.random() * 20, shoot: .8 + Math.random() * 1.2, angle: 0, alive: true,
  }));
  raiseWanted(1, "총성이 들렸다. 신고가 접수됐다.");
  toast("적들이 나타났다. 엄폐물 사이를 움직이며 마우스로 조준해.");
}

const RACE_CHECKPOINTS = {
  "m4": [[1045, 880], [1545, 880], [2045, 460], [1045, 460], [545, 880]],
  "m10": [[545, 1720], [1045, 1720], [1545, 2140], [1045, 2140], [545, 2140], [545, 1720]],
};

function startRace() {
  const id = state.mission.id;
  const base = RACE_CHECKPOINTS[id] || [[850, 900], [1450, 860], [1750, 1250], [850, 1260]];
  state.mission.phase = "race";
  state.mission.checkpoints = base.map(([x, y]) => [x, y]);
  state.mission.checkpointIndex = 0;
  state.mission.raceTimer = id === "m10" ? 115 : 95;
  toast("레이스 시작! 체크포인트를 순서대로 지나가.");
}

function nearestCar(maxDistance = 45) {
  return state.cars.filter((car) => car.health > 0).map((car) => ({ car, distance: Math.hypot(state.x - car.x, state.y - car.y) }))
    .filter((entry) => entry.distance < maxDistance).sort((a, b) => a.distance - b.distance)[0]?.car || null;
}

function enterVehicle(car) {
  state.inVehicle = car.id;
  state.x = car.x; state.y = car.y; state.angle = car.angle;
  if (!car.owned) {
    raiseWanted(.75, "차량 절도 신고가 접수됐다.");
    toast("차량을 훔쳤다. 주변에 경찰이 있으면 수배될 수 있어.");
  } else toast(`${car.name}에 탑승했다.`);
  save();
  renderHud();
}

function exitVehicle() {
  const car = state.cars.find((vehicle) => vehicle.id === state.inVehicle);
  if (!car) { state.inVehicle = null; return; }
  state.x = car.x + Math.cos(car.angle + Math.PI / 2) * 62;
  state.y = car.y + Math.sin(car.angle + Math.PI / 2) * 62;
  state.angle = car.angle;
  car.speed *= .45;
  state.inVehicle = null;
  toast("차에서 내렸다.");
  save();
  renderHud();
}

function raiseWanted(amount = 1, message = "") {
  state.wanted = Math.min(5, state.wanted + amount);
  state.heatTimer = 0;
  state.lastCrime = performance.now();
  if (message) toast(message);
  renderHud();
}

function finishMission() {
  const mission = missionData();
  if (!mission) return;
  const side = state.mission.type === "side";
  const reward = mission.reward + Math.max(0, state.level - 1) * 20;
  state.cash += reward;
  state.rep += mission.xp;
  state.xp += mission.xp;
  while (state.xp >= levelThreshold(state.level)) {
    state.xp -= levelThreshold(state.level);
    state.level += 1;
    state.health = Math.min(maxHealth(), state.health + 12);
    state.ammo += 15;
    toast(`REP LEVEL UP · ${state.level} · 체력과 탄약이 보충됐다.`);
  }
  if (side) {
    state.sideCount[mission.id] = (state.sideCount[mission.id] || 0) + 1;
    state.sideCompleted.push(mission.id);
  } else {
    state.completed.push(mission.id);
  }
  state.mission = null;
  state.currentSide = null;
  state.enemies = [];
  if (mission.kind === "escape") {
    state.wanted = 0;
    state.police = [];
    state.heatTimer = 0;
  }
  toast(`의뢰 완료 · $${reward} · REP +${mission.xp}`, 3600);
  phoneOpen = false;
  state.phoneOpen = false;
  renderPhone();
  renderHud();
  save();
}

function buyThing(id) {
  const offers = { ammo: [70, "탄약 45발"], armor: [120, "방탄 조끼"], medkit: [90, "응급 치료"] };
  const [price, name] = offers[id] || [];
  if (!price || state.cash < price) return;
  state.cash -= price;
  if (id === "ammo") state.ammo += 45;
  if (id === "armor") state.armor = Math.min(100, state.armor + 50);
  if (id === "medkit") state.health = Math.min(maxHealth(), state.health + 55);
  toast(`${name} 구매 완료.`);
  renderHud(); renderPhone(); save();
}

function buyCar(id) {
  const car = VEHICLES[id];
  if (!car || state.cash < car.price || state.ownedCars.includes(id)) return;
  state.cash -= car.price;
  state.ownedCars.push(id);
  spawnOwnedCar(id);
  toast(`${car.name} 구매 완료. 차고 근처에 주차해뒀어.`);
  renderHud(); renderPhone(); save();
}

function spawnOwnedCar(id) {
  const spec = VEHICLES[id];
  let spot = [state.x + 50, state.y + 35];
  if (state.inVehicle) spot = [state.x + 60, state.y + 40];
  state.cars.push(makeCar(`owned-${id}-${Date.now()}`, id, spot[0], spot[1], state.angle || 0, true));
}

function selectCharacter(id) {
  if (!CHARACTERS[id] || id === state.character) return;
  const oldMax = maxHealth();
  const ratio = state.health / oldMax;
  state.character = id;
  const newMax = maxHealth();
  state.health = Math.max(1, Math.round(newMax * ratio));
  state.phoneOpen = false; phoneOpen = false;
  renderPhone(); renderHud(); save();
  toast(`${CHARACTERS[id].name}으로 전환했다.`);
}

function closePhone() {
  phoneOpen = false;
  state.phoneOpen = false;
  renderPhone();
}

function screenToWorld(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: camera.x + ((event.clientX - rect.left) / rect.width) * W,
    y: camera.y + ((event.clientY - rect.top) / rect.height) * H,
  };
}

function shoot() {
  if (!state.started || phoneOpen || state.ammo <= 0) {
    if (state.ammo <= 0) toast("탄약이 없다. 휴대폰 상점에서 보충해.");
    return;
  }
  const origin = state.inVehicle ? state.cars.find((car) => car.id === state.inVehicle) : { x: state.x, y: state.y };
  const direction = normalize(state.mouseWorld.x - origin.x, state.mouseWorld.y - origin.y);
  state.bullets.push({
    x: origin.x + direction.x * 18, y: origin.y + direction.y * 18,
    vx: direction.x * 690, vy: direction.y * 690, life: 1.1,
    damage: 28 * CHARACTERS[state.character].damage + Math.max(0, state.level - 1) * 2,
    owner: "player",
  });
  state.ammo -= 1;
  state.angle = Math.atan2(direction.y, direction.x);
  if (state.wanted < 1 && Math.random() < .17) raiseWanted(.35, "총성을 들은 시민이 경찰에 신고했다.");
}

function dodge() {
  if (!state.started || state.inVehicle || phoneOpen || state.dodgeCooldown > 0) return;
  const x = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
  const y = (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0);
  const direction = normalize(x, y);
  const fallback = { x: Math.cos(state.angle), y: Math.sin(state.angle) };
  const move = direction.x || direction.y ? direction : fallback;
  const nextX = Math.max(10, Math.min(WORLD.width - 10, state.x + move.x * 105));
  const nextY = Math.max(10, Math.min(WORLD.height - 10, state.y + move.y * 105));
  if (!isBlocked(nextX, state.y, 9)) state.x = nextX;
  if (!isBlocked(state.x, nextY, 9)) state.y = nextY;
  state.angle = Math.atan2(move.y, move.x);
  state.invulnerable = .42;
  state.dodgeCooldown = 1.15;
  burst(state.x, state.y, "#f0b2b5", "회피");
}

function normalize(x, y) {
  const length = Math.hypot(x, y);
  return length > 0 ? { x: x / length, y: y / length } : { x: 0, y: 0 };
}

function isBlocked(x, y, radius = 10) {
  return buildings.some((b) => x + radius > b.x && x - radius < b.x + b.w && y + radius > b.y && y - radius < b.y + b.h);
}

function updateGame(dt) {
  if (phoneOpen) return;
  state.worldElapsed += dt;
  state.invulnerable = Math.max(0, state.invulnerable - dt);
  state.dodgeCooldown = Math.max(0, state.dodgeCooldown - dt);
  state.dayTime = (state.dayTime + dt / 420) % 1;
  const character = CHARACTERS[state.character];
  const currentCar = state.inVehicle ? state.cars.find((car) => car.id === state.inVehicle) : null;
  const xAxis = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
  const yAxis = (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0);
  if (currentCar) {
    const spec = VEHICLES[currentCar.model];
    const accelerating = keys.has("w") || keys.has("arrowup");
    const reversing = keys.has("s") || keys.has("arrowdown");
    const braking = keys.has(" ") || keys.has("space");
    if (accelerating) currentCar.speed = Math.min(spec.maxSpeed, currentCar.speed + spec.accel * character.speed * dt);
    else if (reversing) currentCar.speed = Math.max(-spec.maxSpeed * .35, currentCar.speed - spec.accel * .72 * dt);
    else currentCar.speed *= Math.pow(.975, dt * 60);
    if (braking) currentCar.speed *= Math.pow(.78, dt * 60);
    const steer = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
    const velocityScale = .23 + Math.min(1, Math.abs(currentCar.speed) / 130) * .8;
    currentCar.angle += steer * spec.turn * velocityScale * dt * (currentCar.speed < 0 ? -1 : 1);
    const nextX = currentCar.x + Math.cos(currentCar.angle) * currentCar.speed * dt;
    const nextY = currentCar.y + Math.sin(currentCar.angle) * currentCar.speed * dt;
    if (isBlocked(nextX, nextY, 20)) {
      currentCar.speed *= -.17;
      currentCar.health -= Math.min(3, Math.abs(currentCar.speed) * .025);
      state.health = Math.max(1, state.health - (Math.abs(currentCar.speed) > 190 ? 2 : 0));
    } else {
      currentCar.x = Math.max(22, Math.min(WORLD.width - 22, nextX));
      currentCar.y = Math.max(22, Math.min(WORLD.height - 22, nextY));
    }
    state.x = currentCar.x; state.y = currentCar.y; state.angle = currentCar.angle;
  } else if (xAxis || yAxis) {
    const direction = normalize(xAxis, yAxis);
    const sprint = keys.has("shift");
    const speed = (sprint ? 250 : 172) * character.speed;
    state.angle = Math.atan2(direction.y, direction.x);
    const nextX = state.x + direction.x * speed * dt;
    const nextY = state.y + direction.y * speed * dt;
    if (!isBlocked(nextX, state.y, 9)) state.x = Math.max(10, Math.min(WORLD.width - 10, nextX));
    if (!isBlocked(state.x, nextY, 9)) state.y = Math.max(10, Math.min(WORLD.height - 10, nextY));
  }

  updateBullets(dt);
  updateEnemies(dt);
  updatePolice(dt);
  updateCivilians(dt);
  updateTraffic(dt);
  updateMission(dt);
  updateParticles(dt);
  updateCamera();
  const prompt = findPrompt();
  const promptNode = document.querySelector("#interaction-prompt");
  promptNode.hidden = !prompt;
  if (prompt) document.querySelector("#prompt-text").textContent = prompt;
  if (state.mission?.phase === "escape") state.mission.escapeTimer -= dt;
  state.saveClock += dt;
  if (state.saveClock > 8) { state.saveClock = 0; save(); }
}

function updateCamera() {
  camera.x = Math.max(0, Math.min(WORLD.width - W, state.x - W / 2));
  camera.y = Math.max(0, Math.min(WORLD.height - H, state.y - H / 2));
}

function updateBullets(dt) {
  for (const bullet of state.bullets) {
    bullet.x += bullet.vx * dt;
    bullet.y += bullet.vy * dt;
    bullet.life -= dt;
    if (isBlocked(bullet.x, bullet.y, 2)) { bullet.life = 0; continue; }
    if (bullet.owner === "player") {
      let hit = state.enemies.find((enemy) => enemy.alive && Math.hypot(enemy.x - bullet.x, enemy.y - bullet.y) < 20);
      if (hit) {
        hit.hp -= bullet.damage;
        bullet.life = 0;
        burst(hit.x, hit.y, "#ff9a86", `-${Math.round(bullet.damage)}`);
        if (hit.hp <= 0) {
          hit.alive = false;
          state.cash += 12;
          state.xp += 12;
          raiseWanted(.25);
          toast("위협 제압 · 현금 +$12");
        }
        continue;
      }
      hit = state.police.find((officer) => officer.alive && Math.hypot(officer.x - bullet.x, officer.y - bullet.y) < 23);
      if (hit) {
        hit.alive = false;
        bullet.life = 0;
        raiseWanted(1, "경찰을 공격했다. 수배 단계 상승!");
        continue;
      }
      const civilian = state.civilians.find((person) => person.alive && Math.hypot(person.x - bullet.x, person.y - bullet.y) < 12);
      if (civilian) {
        civilian.alive = false;
        bullet.life = 0;
        raiseWanted(1.3, "시민이 다쳤다. 경찰이 추격을 시작한다.");
      }
    } else {
      const radius = state.inVehicle ? 22 : 13;
      if (Math.hypot(state.x - bullet.x, state.y - bullet.y) < radius) {
        bullet.life = 0;
        if (state.invulnerable <= 0) {
          if (state.armor > 0) state.armor = Math.max(0, state.armor - bullet.damage);
          else state.health = Math.max(0, state.health - bullet.damage);
          burst(state.x, state.y, "#f27e70", `-${bullet.damage}`);
          if (state.health <= 0) playerBusted();
        }
      }
    }
  }
  state.bullets = state.bullets.filter((bullet) => bullet.life > 0 && bullet.x > 0 && bullet.x < WORLD.width && bullet.y > 0 && bullet.y < WORLD.height);
}

function updateEnemies(dt) {
  for (const enemy of state.enemies) {
    if (!enemy.alive) continue;
    const dx = state.x - enemy.x;
    const dy = state.y - enemy.y;
    const distance = Math.hypot(dx, dy) || 1;
    enemy.angle = Math.atan2(dy, dx);
    if (distance > 190) {
      const nx = enemy.x + dx / distance * enemy.speed * dt;
      const ny = enemy.y + dy / distance * enemy.speed * dt;
      if (!isBlocked(nx, enemy.y, 12)) enemy.x = nx;
      if (!isBlocked(enemy.x, ny, 12)) enemy.y = ny;
    }
    enemy.shoot -= dt;
    if (distance < 450 && enemy.shoot <= 0) {
      const direction = normalize(dx, dy);
      state.bullets.push({ x: enemy.x, y: enemy.y, vx: direction.x * 270, vy: direction.y * 270, life: 1.5, damage: 9, owner: "enemy" });
      enemy.shoot = 1.25 + Math.random() * .8;
    }
  }
  state.enemies = state.enemies.filter((enemy) => enemy.alive || enemy.hp > 0);
}

function spawnPolice() {
  const count = Math.ceil(state.wanted);
  while (state.police.filter((officer) => officer.alive).length < count) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 430 + Math.random() * 260;
    state.police.push({
      id: `cop-${Date.now()}-${Math.random()}`, x: Math.max(30, Math.min(WORLD.width - 30, state.x + Math.cos(angle) * distance)),
      y: Math.max(30, Math.min(WORLD.height - 30, state.y + Math.sin(angle) * distance)),
      speed: 82 + state.wanted * 18, alive: true, attackTimer: 1.1, inCar: true, angle: angle + Math.PI,
    });
  }
}

function updatePolice(dt) {
  if (state.wanted > 0) spawnPolice();
  const active = state.police.filter((officer) => officer.alive);
  let seen = false;
  for (const officer of active) {
    const dx = state.x - officer.x;
    const dy = state.y - officer.y;
    const distance = Math.hypot(dx, dy) || 1;
    officer.angle = Math.atan2(dy, dx);
    if (distance < 540 && state.wanted > 0) seen = true;
    if (distance > 38) {
      const speed = officer.speed * (state.inVehicle ? 1.65 : .85);
      const nx = officer.x + dx / distance * speed * dt;
      const ny = officer.y + dy / distance * speed * dt;
      if (!isBlocked(nx, officer.y, 17)) officer.x = nx;
      if (!isBlocked(officer.x, ny, 17)) officer.y = ny;
    } else {
      officer.attackTimer -= dt;
      if (officer.attackTimer <= 0) {
        if (state.invulnerable > 0) { officer.attackTimer = .55; continue; }
        if (state.armor > 0) state.armor = Math.max(0, state.armor - 8);
        else state.health = Math.max(0, state.health - 8);
        officer.attackTimer = 1.1;
        burst(state.x, state.y, "#8cc7e8", "-8");
        if (state.health <= 0) playerBusted();
      }
    }
  }
  if (state.wanted > 0) {
    if (seen) state.heatTimer = 0;
    else state.heatTimer += dt;
    const escapeThreshold = state.mission?.phase === "escape" ? 26 : 15;
    if (state.heatTimer > escapeThreshold) {
      state.wanted = Math.max(0, state.wanted - 1);
      state.heatTimer = 0;
      if (state.wanted === 0) { state.police = []; toast("수배 해제. 일단은 안전해."); }
      else state.police = state.police.filter((officer) => Math.hypot(state.x - officer.x, state.y - officer.y) < 700);
    }
  }
}

function playerBusted() {
  state.health = Math.ceil(maxHealth() * .75);
  state.armor = 0;
  state.cash = Math.max(0, state.cash - 110);
  state.wanted = 0; state.heatTimer = 0; state.police = [];
  if (state.mission?.phase === "combat") { state.enemies = []; state.mission.phase = "navigate"; state.mission.combatStarted = false; }
  state.inVehicle = null;
  state.x = 545; state.y = 460;
  toast("병원에서 깨어났다. 치료비 $110 · 진행 중인 의뢰는 유지된다.", 3600);
  save(); renderHud();
}

function updateCivilians(dt) {
  for (const person of state.civilians) {
    if (!person.alive) continue;
    if (Math.random() < dt * .8) person.angle += (Math.random() - .5) * .8;
    person.x += Math.cos(person.angle) * person.speed * dt;
    person.y += Math.sin(person.angle) * person.speed * dt;
    if (person.x < 20 || person.x > WORLD.width - 20 || person.y < 20 || person.y > WORLD.height - 20 || isBlocked(person.x, person.y, 4)) person.angle += Math.PI * (.7 + Math.random() * .6);
    if (state.inVehicle && Math.abs(state.cars.find((car) => car.id === state.inVehicle)?.speed || 0) > 150 && Math.hypot(state.x - person.x, state.y - person.y) < 20) {
      person.alive = false;
      raiseWanted(1, "사고가 났다. 경찰이 신고를 받았다.");
    }
  }
}

function updateMission(dt) {
  if (!state.mission) return;
  const mission = missionData();
  if (!mission) return;
  if (mission.kind === "race" && state.mission.phase === "navigate") {
    startRace();
  }
  if (mission.kind === "race" && state.mission.phase === "race") {
    state.mission.raceTimer -= dt;
    const target = missionTarget();
    if (target && Math.hypot(state.x - target[0], state.y - target[1]) < 54) {
      state.mission.checkpointIndex += 1;
      if (state.mission.checkpointIndex >= state.mission.checkpoints.length) finishMission();
      else toast(`체크포인트 ${state.mission.checkpointIndex + 1} / ${state.mission.checkpoints.length}`, 850);
    }
    if (state.mission?.phase === "race" && state.mission.raceTimer <= 0) {
      state.mission.raceTimer = state.mission.id === "m10" ? 115 : 95;
      state.mission.checkpointIndex = 0;
      toast("시간 초과! 레이스가 다시 시작됐다.", 2200);
    }
  }
  if (mission.kind === "escape" && state.mission.phase === "escape" && state.mission.escapeTimer <= 0) {
    state.wanted = 0; state.police = []; state.heatTimer = 0;
    finishMission();
  }
  if (mission.kind === "combat" && state.mission.phase === "combat" && state.enemies.every((enemy) => !enemy.alive || enemy.hp <= 0)) finishMission();
}

function updateTraffic(dt) {
  for (const car of state.cars) {
    if (!car.traffic || car.id === state.inVehicle) continue;
    car.x += Math.cos(car.angle) * car.speed * dt;
    car.y += Math.sin(car.angle) * car.speed * dt;
    if (car.x < 30) car.x = WORLD.width - 35;
    if (car.x > WORLD.width - 25) car.x = 35;
    if (car.y < 25) car.y = WORLD.height - 30;
    if (car.y > WORLD.height - 25) car.y = 30;
    if (state.inVehicle && Math.abs(state.cars.find((entry) => entry.id === state.inVehicle)?.speed || 0) > 150 && Math.hypot(state.x - car.x, state.y - car.y) < 32) {
      const playerCar = state.cars.find((entry) => entry.id === state.inVehicle);
      playerCar.speed *= .55;
      playerCar.health -= 2;
      burst(state.x, state.y, "#ffd28c", "충돌");
    }
  }
}

function findPrompt() {
  if (phoneOpen) return null;
  if (state.inVehicle) return "F  차량에서 내리기";
  const car = nearestCar(55);
  if (car) return `E  ${car.owned ? "탑승" : "차량 절도"} · ${car.name}`;
  const mission = missionData();
  const target = missionTarget();
  if (mission && target && Math.hypot(state.x - target[0], state.y - target[1]) < 88) {
    if (mission.kind === "combat" && state.mission.phase !== "combat") return "E  진입 · 교전 시작";
    if (mission.kind === "escape" && state.mission.phase !== "escape") return "E  추격을 유도";
    if (mission.kind === "collect" || mission.kind === "drive") return "E  목표 확인";
  }
  return null;
}

function updateParticles(dt) {
  state.particles = state.particles.filter((particle) => {
    particle.life -= dt;
    particle.y -= dt * 27;
    return particle.life > 0;
  });
}

function burst(x, y, color, text = "") {
  state.particles.push({ x, y, color, text, life: .65 });
}

function gameLoop(now) {
  frame = 0;
  if (!state.started) return;
  const dt = Math.min(.045, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  updateGame(dt);
  drawWorld();
  if (now % 140 < 35) renderHud();
  frame = requestAnimationFrame(gameLoop);
}

function drawWorld() {
  updateCamera();
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(-camera.x, -camera.y);
  drawCity();
  drawObjectives();
  for (const car of state.cars) if (car.health > 0) drawCar(car);
  for (const person of state.civilians) if (person.alive && inView(person.x, person.y, 40)) drawPerson(person);
  for (const enemy of state.enemies) if (enemy.alive && inView(enemy.x, enemy.y, 50)) drawEnemy(enemy);
  for (const officer of state.police) if (officer.alive && inView(officer.x, officer.y, 60)) drawPolice(officer);
  drawBullets();
  drawParticles();
  if (!state.inVehicle) drawPlayer();
  ctx.restore();
  drawMinimap();
  drawLighting();
}

function inView(x, y, margin = 0) { return x > camera.x - margin && x < camera.x + W + margin && y > camera.y - margin && y < camera.y + H + margin; }

function drawCity() {
  ctx.fillStyle = "#64665a";
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  ctx.fillStyle = "#304f55";
  ctx.fillRect(3020, 0, 180, WORLD.height);
  for (let x = 0; x <= WORLD.width; x += 500) {
    ctx.fillStyle = "#4b4d4b";
    ctx.fillRect(x, 0, 88, WORLD.height);
    ctx.fillStyle = "#848078";
    ctx.fillRect(x - 6, 0, 6, WORLD.height);
    ctx.fillRect(x + 88, 0, 6, WORLD.height);
    ctx.strokeStyle = "#c8b89088"; ctx.lineWidth = 2; ctx.setLineDash([24, 28]);
    ctx.beginPath(); ctx.moveTo(x + 44, 0); ctx.lineTo(x + 44, WORLD.height); ctx.stroke(); ctx.setLineDash([]);
  }
  for (let y = 0; y <= WORLD.height; y += 420) {
    ctx.fillStyle = "#4b4d4b";
    ctx.fillRect(0, y, 3020, 78);
    ctx.fillStyle = "#848078"; ctx.fillRect(0, y - 6, 3020, 6); ctx.fillRect(0, y + 78, 3020, 6);
    ctx.strokeStyle = "#c8b89088"; ctx.lineWidth = 2; ctx.setLineDash([24, 28]);
    ctx.beginPath(); ctx.moveTo(0, y + 39); ctx.lineTo(3020, y + 39); ctx.stroke(); ctx.setLineDash([]);
  }
  for (const park of parks) {
    if (!inView(park.x, park.y, 400)) continue;
    ctx.fillStyle = "#4b6650"; ctx.fillRect(park.x, park.y, park.w, park.h);
    ctx.fillStyle = "#b7ae8c"; ctx.font = "11px sans-serif"; ctx.fillText(park.name, park.x + 13, park.y + 20);
    for (let i = 0; i < 7; i += 1) drawTree(park.x + 25 + i * 43, park.y + 60 + (i % 2) * 92);
  }
  for (const building of buildings) {
    if (!inView(building.x, building.y, 260)) continue;
    drawBuilding(building);
  }
  drawCoast();
  drawStreetLabels();
}

function drawBuilding(b) {
  ctx.fillStyle = "#292c2c66"; ctx.fillRect(b.x + 8, b.y + 10, b.w, b.h);
  ctx.fillStyle = b.color; ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.fillStyle = "#a09b8970"; ctx.fillRect(b.x + 3, b.y + 3, b.w - 6, 5);
  ctx.fillStyle = "#4e504d"; ctx.fillRect(b.x + 8, b.y + b.h - 10, b.w - 16, 5);
  const cols = Math.max(2, Math.floor(b.w / 28));
  const rows = Math.max(2, Math.floor(b.h / 30));
  for (let cx = 0; cx < cols; cx += 1) {
    for (let cy = 0; cy < rows; cy += 1) {
      const lit = hash(cx + b.x, cy + b.y) > .55 || (state.dayTime % 1 < .27 && hash(cx + b.y, cy + b.x) > .3);
      ctx.fillStyle = lit ? "#dcbf8478" : "#343a3a";
      ctx.fillRect(b.x + 12 + cx * 26, b.y + 15 + cy * 28, 9, 11);
    }
  }
  if (b.roof > .74) {
    ctx.fillStyle = "#d5718666"; ctx.fillRect(b.x + 10, b.y + 10, Math.min(62, b.w - 18), 11);
  }
}

function drawTree(x, y) {
  ctx.fillStyle = "#493d31"; ctx.fillRect(x - 2, y, 5, 15);
  ctx.beginPath(); ctx.arc(x, y - 4, 13, 0, Math.PI * 2); ctx.fillStyle = "#264635"; ctx.fill();
  ctx.beginPath(); ctx.arc(x - 3, y - 7, 7, 0, Math.PI * 2); ctx.fillStyle = "#375b43"; ctx.fill();
}

function drawCoast() {
  ctx.fillStyle = "#345f64";
  for (let x = 3040; x < 3200; x += 23) {
    ctx.globalAlpha = .18 + .1 * Math.sin(state.worldElapsed * 2 + x);
    ctx.fillRect(x, 0, 5, WORLD.height);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#8b7d68"; ctx.fillRect(2965, 0, 55, WORLD.height);
  ctx.fillStyle = "#aa9b7d"; ctx.fillRect(2976, 0, 4, WORLD.height);
  for (let y = 260; y < WORLD.height; y += 430) {
    ctx.fillStyle = "#74624f"; ctx.fillRect(2910, y, 110, 16);
    ctx.fillStyle = "#b39770"; ctx.fillRect(2900, y + 7, 120, 3);
  }
}

function drawStreetLabels() {
  ctx.save(); ctx.font = "bold 9px monospace"; ctx.textAlign = "center"; ctx.fillStyle = "#ddd5c533";
  const labels = [[250, 205, "CALLE OCHO"], [755, 625, "PALM AVENUE"], [1255, 1045, "OCEAN DRIVE"], [1755, 1465, "MIRAGE BLVD"], [2255, 625, "BISCAYNE WAY"], [2755, 1885, "PORT AZUL"]];
  labels.forEach(([x, y, name]) => { if (inView(x, y, 40)) ctx.fillText(name, x, y); });
  ctx.restore();
}

function drawCar(car) {
  ctx.save();
  ctx.translate(car.x, car.y); ctx.rotate(car.angle);
  const spec = VEHICLES[car.model];
  ctx.fillStyle = "#11141688"; ctx.fillRect(-24, -9, 54, 24);
  ctx.fillStyle = car.color || spec.color; ctx.beginPath(); ctx.roundRect(-28, -13, 56, 26, 7); ctx.fill();
  ctx.fillStyle = "#26353a"; ctx.beginPath(); ctx.roundRect(-9, -10, 22, 20, 4); ctx.fill();
  ctx.fillStyle = "#bacac599"; ctx.fillRect(9, -9, 8, 18);
  ctx.fillStyle = "#ffe1a4"; ctx.fillRect(23, -10, 4, 6); ctx.fillRect(23, 4, 4, 6);
  ctx.fillStyle = "#ed655d"; ctx.fillRect(-28, -10, 3, 6); ctx.fillRect(-28, 4, 3, 6);
  ctx.fillStyle = "#171819"; ctx.fillRect(-19, -15, 11, 3); ctx.fillRect(12, -15, 11, 3); ctx.fillRect(-19, 12, 11, 3); ctx.fillRect(12, 12, 11, 3);
  ctx.restore();
}

function drawPerson(person) {
  ctx.save(); ctx.translate(person.x, person.y); ctx.rotate(person.angle);
  ctx.fillStyle = "#171817"; ctx.beginPath(); ctx.ellipse(0, 3, 6, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = person.color; ctx.fillRect(-5, -5, 10, 12);
  ctx.fillStyle = "#dab798"; ctx.beginPath(); ctx.arc(0, -8, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawEnemy(enemy) {
  ctx.save(); ctx.translate(enemy.x, enemy.y); ctx.rotate(enemy.angle);
  ctx.fillStyle = "#211819"; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#db725f"; ctx.fillRect(-6, -7, 12, 14);
  ctx.fillStyle = "#f3cbaa"; ctx.beginPath(); ctx.arc(0, -9, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e9e6d6"; ctx.fillRect(6, -2, 12, 4);
  ctx.restore();
  ctx.fillStyle = "#3a2624"; ctx.fillRect(enemy.x - 16, enemy.y - 21, 32, 3);
  ctx.fillStyle = "#e86d5f"; ctx.fillRect(enemy.x - 16, enemy.y - 21, 32 * Math.max(0, enemy.hp / enemy.maxHp), 3);
}

function drawPolice(officer) {
  ctx.save(); ctx.translate(officer.x, officer.y); ctx.rotate(officer.angle);
  ctx.fillStyle = "#242b30"; ctx.beginPath(); ctx.roundRect(-24, -12, 48, 24, 5); ctx.fill();
  ctx.fillStyle = "#d2d5cd"; ctx.fillRect(-5, -10, 19, 20);
  ctx.fillStyle = state.worldElapsed % .4 < .2 ? "#e6575d" : "#68b9df"; ctx.fillRect(-3, -15, 9, 4);
  ctx.fillStyle = "#ffedc6"; ctx.fillRect(20, -8, 4, 5); ctx.fillRect(20, 3, 4, 5);
  ctx.restore();
}

function drawPlayer() {
  ctx.save(); ctx.translate(state.x, state.y); ctx.rotate(state.angle);
  const character = CHARACTERS[state.character];
  ctx.fillStyle = "#0c0d0ecc"; ctx.beginPath(); ctx.ellipse(0, 5, 11, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = state.invulnerable > 0 && Math.floor(state.worldElapsed * 25) % 2 === 0 ? "#fff0c2" : character.color; ctx.fillRect(-7, -7, 14, 17);
  ctx.fillStyle = "#e8c2a2"; ctx.beginPath(); ctx.arc(0, -11, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#19191a"; ctx.fillRect(5, -1, 13, 3);
  ctx.restore();
}

function drawBullets() {
  for (const bullet of state.bullets) {
    ctx.beginPath(); ctx.arc(bullet.x, bullet.y, bullet.owner === "player" ? 3 : 4, 0, Math.PI * 2);
    ctx.fillStyle = bullet.owner === "player" ? "#ffe3a1" : "#fa665b";
    ctx.shadowBlur = 9; ctx.shadowColor = ctx.fillStyle; ctx.fill(); ctx.shadowBlur = 0;
  }
}

function drawParticles() {
  for (const particle of state.particles) {
    ctx.globalAlpha = Math.min(1, particle.life * 1.7);
    ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillStyle = particle.color; ctx.fillText(particle.text, particle.x, particle.y);
  }
  ctx.globalAlpha = 1;
}

function drawObjectives() {
  const target = missionTarget() || (!state.mission ? nextMission()?.target : null);
  if (!target) return;
  const pulse = 18 + Math.sin(state.worldElapsed * 4) * 5;
  ctx.beginPath(); ctx.arc(target[0], target[1], pulse, 0, Math.PI * 2);
  ctx.strokeStyle = "#ed7892"; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(target[0], target[1], 5, 0, Math.PI * 2); ctx.fillStyle = "#fff0d0"; ctx.fill();
  ctx.fillStyle = "#f7a1ae"; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
  ctx.fillText(state.mission?.phase === "race" ? `CHECKPOINT ${state.mission.checkpointIndex + 1}` : "GPS", target[0], target[1] - 27);
}

function drawLighting() {
  const phase = state.dayTime % 1;
  const darkness = phase < .25 || phase > .77 ? .34 : phase > .58 ? .18 : 0;
  if (darkness) {
    ctx.fillStyle = `rgba(9,13,29,${darkness})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const sx = state.x - camera.x;
    const sy = state.y - camera.y;
    const glow = ctx.createRadialGradient(sx, sy, 20, sx, sy, 240);
    glow.addColorStop(0, "rgba(251,180,119,.12)");
    glow.addColorStop(1, "rgba(251,180,119,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}

function drawMinimap() {
  if (!miniCtx) return;
  const mw = minimap.width, mh = minimap.height;
  miniCtx.fillStyle = "#40504d"; miniCtx.fillRect(0, 0, mw, mh);
  miniCtx.fillStyle = "#315962"; miniCtx.fillRect(mw * .94, 0, mw * .06, mh);
  miniCtx.fillStyle = "#62615d";
  for (let x = 0; x <= WORLD.width; x += 500) miniCtx.fillRect((x / WORLD.width) * mw, 0, (88 / WORLD.width) * mw, mh);
  for (let y = 0; y <= WORLD.height; y += 420) miniCtx.fillRect(0, (y / WORLD.height) * mh, mw, (78 / WORLD.height) * mh);
  for (const park of parks) {
    miniCtx.fillStyle = "#5a7755";
    miniCtx.fillRect((park.x / WORLD.width) * mw, (park.y / WORLD.height) * mh, (park.w / WORLD.width) * mw, (park.h / WORLD.height) * mh);
  }
  const target = missionTarget() || (!state.mission ? nextMission()?.target : null);
  if (target) {
    miniCtx.beginPath(); miniCtx.arc(target[0] / WORLD.width * mw, target[1] / WORLD.height * mh, 4, 0, Math.PI * 2);
    miniCtx.fillStyle = "#f07e98"; miniCtx.fill();
  }
  for (const officer of state.police) if (officer.alive) {
    miniCtx.fillStyle = "#80d7e4"; miniCtx.fillRect(officer.x / WORLD.width * mw - 1, officer.y / WORLD.height * mh - 1, 3, 3);
  }
  miniCtx.beginPath(); miniCtx.arc(state.x / WORLD.width * mw, state.y / WORLD.height * mh, 4, 0, Math.PI * 2);
  miniCtx.fillStyle = "#fff1bd"; miniCtx.fill();
  miniCtx.strokeStyle = "#ffffff77"; miniCtx.stroke();
}

function handleAction(action, id) {
  switch (action) {
    case "pick-character": state.selectedCharacter = id; document.querySelectorAll(".character-pick").forEach((button) => button.classList.toggle("selected", button.dataset.id === id)); break;
    case "start-game": state.character = state.selectedCharacter || state.character; startGame(); break;
    case "open-phone": phoneOpen = true; state.phoneOpen = true; phoneTab = "jobs"; renderPhone(); break;
    case "close-phone": closePhone(); break;
    case "phone-tab": phoneTab = id; renderPhone(); break;
    case "accept-main": acceptMainMission(id); break;
    case "accept-side": acceptSideMission(id); break;
    case "switch-character": selectCharacter(state.character === "yuna" ? "tae" : "yuna"); break;
    case "select-character": selectCharacter(id); break;
    case "buy": buyThing(id); break;
    case "buy-car": buyCar(id); break;
    case "spawn-car": spawnOwnedCar(id); closePhone(); toast("차량을 근처로 불렀다."); break;
    case "touch-action": if (id === "fire") shoot(); else if (id === "dodge") dodge(); else if (id === "interact") interact(); break;
    case "touch-key": break;
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button.dataset.action, button.dataset.id);
});
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "escape" && phoneOpen) { closePhone(); return; }
  if (!state.started) return;
  if (key === "tab") { event.preventDefault(); if (!phoneOpen) selectCharacter(state.character === "yuna" ? "tae" : "yuna"); return; }
  if (["input", "textarea"].includes(event.target?.tagName?.toLowerCase())) return;
  if (key === "e" || key === "f" && state.inVehicle) { event.preventDefault(); if (key === "f" && state.inVehicle) exitVehicle(); else interact(); return; }
  if (key === " " || key === "space") { event.preventDefault(); if (state.inVehicle) { const car = state.cars.find((entry) => entry.id === state.inVehicle); if (car) car.speed *= .65; } else if (!state.phoneOpen) dodge(); return; }
  if (key === "shift") keys.add("shift");
  if (["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright", "shift"].includes(key)) {
    keys.add(key);
    event.preventDefault();
  }
});
document.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  keys.delete(key);
  if (key === "shift") keys.delete("shift");
});
window.addEventListener("blur", () => keys.clear());
canvas.addEventListener("pointermove", (event) => { mouseWorld = screenToWorld(event); });
canvas.addEventListener("pointerdown", (event) => {
  if (phoneOpen) return;
  event.preventDefault();
  mouseWorld = screenToWorld(event);
  shoot();
});
document.querySelectorAll('[data-action="touch-key"]').forEach((button) => {
  const key = button.dataset.key;
  const stop = () => keys.delete(key);
  button.addEventListener("pointerdown", (event) => { event.preventDefault(); keys.add(key); button.setPointerCapture?.(event.pointerId); });
  button.addEventListener("pointerup", stop);
  button.addEventListener("pointercancel", stop);
  button.addEventListener("lostpointercapture", stop);
});
document.addEventListener("visibilitychange", () => { if (!document.hidden) lastFrame = performance.now(); });

if (state.started) resumeGame();
