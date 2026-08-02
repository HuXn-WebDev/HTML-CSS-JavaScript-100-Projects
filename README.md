 <!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>مدينة المهام البغدادية - Iraqi City Open World 3D</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; user-select: none; -webkit-user-select: none; }
body { overflow: hidden; background: #050814; color: #fff; touch-action: none; }
#gameCanvas { display: block; width: 100vw; height: 100vh; }
#ui { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 10; }
.panel { background: rgba(10, 15, 30, 0.85); border: 1px solid rgba(0, 212, 255, 0.4); border-radius: 12px; padding: 12px 16px; backdrop-filter: blur(10px); box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5); }
#hud-top { position: absolute; top: 15px; left: 15px; right: 15px; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
#stats { display: flex; gap: 10px; }
.stat { padding: 8px 14px; font-size: 14px; font-weight: bold; min-width: 90px; }
.stat-value { color: #00d4ff; font-size: 20px; display: block; }
#speedometer { position: absolute; bottom: 25px; left: 25px; width: 120px; height: 120px; border-radius: 50%; display: flex; flex-direction: column; justify-content: center; align-items: center; }
#speed-value { font-size: 34px; font-weight: 900; color: #00d4ff; line-height: 1; }
#speed-unit { font-size: 11px; color: #8a99ad; text-transform: uppercase; margin-top: 2px; }
#controls-hint { position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%); text-align: center; font-size: 13px; opacity: 0.85; background: rgba(0,0,0,0.6); padding: 6px 16px; border-radius: 20px; border: 1px solid rgba(0,212,255,0.3); }
#dialogue-box { position: absolute; bottom: 90px; left: 50%; transform: translateX(-50%); width: 90%; max-width: 550px; background: rgba(10, 20, 40, 0.95); border: 2px solid #ffcc00; border-radius: 15px; padding: 15px 20px; text-align: center; font-size: 18px; font-weight: bold; color: #fff; box-shadow: 0 0 25px rgba(255,204,0,0.4); display: none; pointer-events: auto; }
#dialogue-speaker { color: #00d4ff; font-size: 14px; margin-bottom: 5px; display: block; text-align: right; }

#start-screen { position: fixed; inset: 0; background: radial-gradient(circle at center, #1a2540 0%, #0a0f1e 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 100; pointer-events: auto; padding: 20px; }
#start-screen h1 { font-size: 46px; color: #00d4ff; text-shadow: 0 0 30px rgba(0,212,255,0.6); margin-bottom: 8px; text-align: center; font-weight: 900; }
#start-screen h2 { font-size: 18px; color: #ffcc00; margin-bottom: 30px; text-align: center; font-weight: 500; }
#start-btn { padding: 18px 55px; font-size: 22px; background: linear-gradient(135deg, #00d4ff, #0055ff); color: white; border: none; border-radius: 50px; cursor: pointer; font-weight: bold; transition: all 0.2s; box-shadow: 0 0 25px rgba(0,212,255,0.5); pointer-events: auto; }
#start-btn:active { transform: scale(0.95); }

/* Touch Controls */
#touch-controls { position: absolute; inset: 0; pointer-events: none; display: none; }
.touch-btn { position: absolute; background: rgba(255,255,255,0.15); border: 2px solid rgba(255,255,255,0.3); border-radius: 50%; pointer-events: auto; touch-action: manipulation; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 18px; backdrop-filter: blur(4px); }
.touch-btn:active { background: rgba(0, 212, 255, 0.4); border-color: #00d4ff; }
#btn-left { bottom: 30px; left: 20px; width: 65px; height: 65px; }
#btn-right { bottom: 30px; left: 95px; width: 65px; height: 65px; }
#btn-gas { bottom: 100px; right: 20px; width: 70px; height: 70px; background: rgba(0,255,136,0.2); border-color: #00ff88; }
#btn-brake { bottom: 20px; right: 20px; width: 65px; height: 65px; background: rgba(255,51,85,0.2); border-color: #ff3355; }
#btn-enter { top: 80px; right: 15px; width: 75px; height: 45px; border-radius: 20px; font-size: 13px; background: rgba(255,204,0,0.2); border-color: #ffcc00; pointer-events: auto; }
#btn-talk { top: 135px; right: 15px; width: 75px; height: 45px; border-radius: 20px; font-size: 13px; background: rgba(0,212,255,0.2); border-color: #00d4ff; pointer-events: auto; }

@media (max-width: 768px) {
  #controls-hint { display: none; }
  #touch-controls { display: block; }
}
</style>
</head>
<body>

<canvas id="gameCanvas"></canvas>

<div id="ui">
  <div id="hud-top">
    <div id="stats">
      <div class="stat panel">💰 المال<span class="stat-value" id="money">250</span></div>
      <div class="stat panel">❤️ الصحة<span class="stat-value" id="health">100</span></div>
      <div class="stat panel">🚶 الحالة<span class="stat-value" id="mode-text" style="color:#ffcc00; font-size:16px;">بالسيارة</span></div>
    </div>
  </div>

  <div id="speedometer" class="panel">
    <div id="speed-value">0</div>
    <div id="speed-unit">كم/س</div>
  </div>

  <div id="dialogue-box">
    <span id="dialogue-speaker">👤 ابن المحلة يقول:</span>
    <div id="dialogue-text">شلونك يا غالي؟ منور المنطقة!</div>
  </div>

  <div id="controls-hint">WASD للقيادة والمشي | F صعود/نزول من السيارة | E التحدث مع الناس | R إعادة</div>

  <button class="touch-btn" id="btn-enter">ترجل 🚶</button>
  <button class="touch-btn" id="btn-talk">تحدث 💬</button>

  <div id="touch-controls">
    <div class="touch-btn" id="btn-left">◀</div>
    <div class="touch-btn" id="btn-right">▶</div>
    <div class="touch-btn" id="btn-gas">▲</div>
    <div class="touch-btn" id="btn-brake">▼</div>
  </div>
</div>

<div id="start-screen">
  <h1>🇮🇶 مدينة بغداد المفتوحة</h1>
  <h2>عالم مفتوح - ترجل من السيارة، استكشف المحلات، وتحدث مع الأهالي</h2>
  <button id="start-btn">ابدأ الجولة 🚗</button>
</div>

<!-- مكتبة Three.js من رابط سريع وموثوق -->
<script src="https://unpkg.com/three@0.128.0/build/three.min.js"></script>

<script>
window.addEventListener('DOMContentLoaded', () => {
  // التحقق من تحميل المحرك
  if (typeof THREE === 'undefined') {
    alert("تعذر تحميل المحرك الثلاثي الأبعاد. يرجى التأكد من الاتصال بالإنترنت لدقيقة ثم إعادة المحاولة.");
    return;
  }

  // ============ الصوتيات والتأثيرات الصوتية ============
  class SoundController {
    constructor() { this.ctx = null; }
    init() {
      if (this.ctx) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      } catch (e) {}
    }
    playSpeech() {
      if (!this.ctx) return;
      try {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(500, this.ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(); osc.stop(this.ctx.currentTime + 0.15);
      } catch (e) {}
    }
  }
  const audio = new SoundController();

  // ============ إعداد المشهد ============
  const canvas = document.getElementById('gameCanvas');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1020);
  scene.fog = new THREE.FogExp2(0x0a1020, 0.003);

  const camera = new THREE.PerspectiveCamera(65, window.innerWidth/window.innerHeight, 0.1, 1500);
  camera.position.set(0, 5, 10);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const ambient = new THREE.AmbientLight(0x445577, 0.9);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xffaa55, 0.8);
  sun.position.set(100, 200, -100);
  scene.add(sun);

  // ============ بناء الشوارع والأرض ============
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x181c26, roughness: 0.6 });

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(300, 10000),
    new THREE.MeshStandardMaterial({ color: 0x0a0f1d })
  );
  ground.rotation.x = -Math.PI/2;
  ground.position.set(0, -0.1, -5000);
  scene.add(ground);

  const road = new THREE.Mesh(new THREE.PlaneGeometry(24, 10000), roadMat);
  road.rotation.x = -Math.PI/2;
  road.position.set(0, 0, -5000);
  scene.add(road);

  for (let side of [-1, 1]) {
    const sidewalk = new THREE.Mesh(
      new THREE.BoxGeometry(8, 0.4, 10000),
      new THREE.MeshStandardMaterial({ color: 0x333b4d })
    );
    sidewalk.position.set(side * 16, 0.2, -5000);
    scene.add(sidewalk);
  }

  // ============ علم العراق ============
  function createIraqiFlag() {
    const flagGroup = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0xaaaaaa }));
    pole.position.y = 4;
    flagGroup.add(pole);

    const rStrip = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.6, 0.04), new THREE.MeshBasicMaterial({ color: 0xce1126 }));
    rStrip.position.set(1.25, 7.3, 0);
    flagGroup.add(rStrip);

    const wStrip = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.6, 0.04), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    wStrip.position.set(1.25, 6.7, 0);
    flagGroup.add(wStrip);

    const bStrip = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.6, 0.04), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    bStrip.position.set(1.25, 6.1, 0);
    flagGroup.add(bStrip);

    return flagGroup;
  }

  // ============ الأبنية والمحلات ============
  const npcs = [];

  function createShopAndBuildings(z) {
    for (let side of [-1, 1]) {
      const group = new THREE.Group();
      const isShop = Math.random() > 0.35;
      const h = isShop ? 10 : 20 + Math.random() * 30;
      const w = 16; const d = 14;

      const building = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: isShop ? 0x2e3b52 : 0x1c2536 })
      );
      building.position.y = h/2;
      group.add(building);

      if (isShop) {
        const sign = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 2.2, 0.3), new THREE.MeshBasicMaterial({ color: 0xffcc00 }));
        sign.position.set(0, 3.5, side * (d/2 + 0.2));
        group.add(sign);

        const flag = createIraqiFlag();
        flag.position.set(0, h, 0);
        group.add(flag);
      }

      group.position.set(side * 25, 0, z);
      scene.add(group);

      if (Math.random() > 0.5) {
        createPedestrian(side * 14, z + (Math.random()-0.5)*10);
      }
    }
  }

  for (let z = 0; z > -5000; z -= 35) {
    createShopAndBuildings(z);
  }

  // ============ المواطنين ============
  const iraqiPhrases = [
    "هلا والله بالغالي! شلون الصحة؟",
    "الله يساعدك خوي، تدلل تأمر أمر!",
    "منور المحلة وردة، الله يحفظك",
    "شلونك بالطيب، تدور كباب لو استكان شاي؟",
    "أهلاً وسهلاً بك بمدينة بغداد الحبيبة!",
    "خيرك إن شاء الله؟ يوميتك سعيدة يا ورد",
    "هلا بيك خوي، شلون الأمور؟"
  ];

  function createPedestrian(x, z) {
    const pGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.5), new THREE.MeshStandardMaterial({ color: [0x00d4ff, 0xffcc00, 0x00ff88, 0xee2288][Math.floor(Math.random()*4)] }));
    body.position.y = 0.75;
    pGroup.add(body);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.3), new THREE.MeshStandardMaterial({ color: 0xffdbac }));
    head.position.y = 1.65;
    pGroup.add(head);

    pGroup.position.set(x, 0, z);
    scene.add(pGroup);

    npcs.push({
      group: pGroup,
      phrase: iraqiPhrases[Math.floor(Math.random() * iraqiPhrases.length)],
      name: ["أبو محمد", "حسين البغدادي", "علي الكرخي", "أبو علي", "مصطفى"][Math.floor(Math.random()*5)]
    });
  }

  // ============ السيارة والشخصية ============
  const car = new THREE.Group();
  const carBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 4.2), new THREE.MeshStandardMaterial({ color: 0xff1133, metalness: 0.7 }));
  carBody.position.y = 0.7;
  car.add(carBody);

  const carFlag = createIraqiFlag();
  carFlag.scale.set(0.5, 0.5, 0.5);
  carFlag.position.set(0, 1.2, -1.8);
  car.add(carFlag);

  car.position.set(0, 0, 0);
  scene.add(car);

  const playerChar = new THREE.Group();
  const pBody = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.5), new THREE.MeshStandardMaterial({ color: 0x00d4ff }));
  pBody.position.y = 0.75;
  playerChar.add(pBody);
  const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.3), new THREE.MeshStandardMaterial({ color: 0xffdbac }));
  pHead.position.y = 1.65;
  playerChar.add(pHead);

  playerChar.position.set(3, 0, 0);
  playerChar.visible = false;
  scene.add(playerChar);

  // ============ سيارات الشارع ============
  const npcCars = [];
  function createNPCCar(z) {
    const cGroup = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(2, 0.8, 4), new THREE.MeshStandardMaterial({ color: 0x2288ff }));
    b.position.y = 0.7;
    cGroup.add(b);

    const lane = Math.random() > 0.5 ? 6 : -6;
    cGroup.position.set(lane, 0, z);
    scene.add(cGroup);
    npcCars.push({ mesh: cGroup, speed: 10 + Math.random() * 10 });
  }

  for (let z = -150; z > -3000; z -= 300) {
    createNPCCar(z);
  }

  // ============ التحكم ============
  const keys = {};
  let isDriving = true;
  let carSpeed = 0;
  let playerSpeed = 8;

  window.addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === 'f') toggleDriveMode();
    if (e.key.toLowerCase() === 'e') interactWithNPC();
  });
  window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

  function bindTouch(id, keyName) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); keys[keyName] = true; });
    btn.addEventListener('touchend', (e) => { e.preventDefault(); keys[keyName] = false; });
  }
  bindTouch('btn-left', 'a');
  bindTouch('btn-right', 'd');
  bindTouch('btn-gas', 'w');
  bindTouch('btn-brake', 's');
  document.getElementById('btn-enter').onclick = () => toggleDriveMode();
  document.getElementById('btn-talk').onclick = () => interactWithNPC();

  function toggleDriveMode() {
    if (isDriving) {
      isDriving = false;
      playerChar.position.set(car.position.x + 2.5, 0, car.position.z);
      playerChar.visible = true;
      document.getElementById('mode-text').textContent = "ترجل 🚶";
      document.getElementById('mode-text').style.color = "#00ff88";
      document.getElementById('btn-enter').textContent = "ركوب 🚗";
    } else {
      const dist = Math.hypot(playerChar.position.x - car.position.x, playerChar.position.z - car.position.z);
      if (dist < 6) {
        isDriving = true;
        playerChar.visible = false;
        document.getElementById('mode-text').textContent = "بالسيارة 🚗";
        document.getElementById('mode-text').style.color = "#ffcc00";
        document.getElementById('btn-enter').textContent = "ترجل 🚶";
      } else {
        showDialogue("🚗 السيارة بعيدة جداً! اقترب منها للركوب.", "تنبيه");
      }
    }
  }

  function interactWithNPC() {
    const pos = isDriving ? car.position : playerChar.position;
    let nearestNPC = null;
    let minDist = 8;

    npcs.forEach(npc => {
      const dist = Math.hypot(pos.x - npc.group.position.x, pos.z - npc.group.position.z);
      if (dist < minDist) {
        minDist = dist;
        nearestNPC = npc;
      }
    });

    if (nearestNPC) {
      audio.playSpeech();
      showDialogue(nearestNPC.phrase, nearestNPC.name);
    } else {
      showDialogue("لا يوجد أحد قريب للتحدث معه، اقترب من المواطنين على الرصيف!", "ملاحظة");
    }
  }

  function showDialogue(text, speaker = "👤 ابن المحلة") {
    const box = document.getElementById('dialogue-box');
    document.getElementById('dialogue-speaker').textContent = speaker;
    document.getElementById('dialogue-text').textContent = text;
    box.style.display = 'block';
    setTimeout(() => { box.style.display = 'none'; }, 3500);
  }

  // ============ الحلقة الرئيسية ============
  let lastTime = performance.now();
  let gameStarted = false;

  function animate() {
    requestAnimationFrame(animate);
    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    if (!gameStarted) {
      renderer.render(scene, camera);
      return;
    }

    if (isDriving) {
      const accel = 25;
      const maxSpeed = 45;
      const friction = 0.96;

      if (keys['w']) carSpeed += accel * dt;
      else if (keys['s']) carSpeed -= accel * dt;
      else carSpeed *= friction;

      carSpeed = Math.max(-15, Math.min(maxSpeed, carSpeed));

      if (Math.abs(carSpeed) > 0.2) {
        const dir = Math.sign(carSpeed);
        if (keys['a']) car.rotation.y += 2.0 * dt * dir;
        if (keys['d']) car.rotation.y -= 2.0 * dt * dir;
      }

      car.position.x += Math.sin(car.rotation.y) * carSpeed * dt;
      car.position.z += Math.cos(car.rotation.y) * carSpeed * dt;

      const camOffset = new THREE.Vector3(-Math.sin(car.rotation.y) * 10, 5, -Math.cos(car.rotation.y) * 10);
      camera.position.lerp(car.position.clone().add(camOffset), 0.1);
      camera.lookAt(car.position.x, car.position.y + 1.2, car.position.z);

      document.getElementById('speed-value').textContent = Math.abs(Math.floor(carSpeed * 3.6));
    } else {
      document.getElementById('speed-value').textContent = "0";

      if (keys['w']) playerChar.position.z -= playerSpeed * dt;
      if (keys['s']) playerChar.position.z += playerSpeed * dt;
      if (keys['a']) playerChar.position.x -= playerSpeed * dt;
      if (keys['d']) playerChar.position.x += playerSpeed * dt;

      camera.position.lerp(new THREE.Vector3(playerChar.position.x, playerChar.position.y + 4, playerChar.position.z + 8), 0.1);
      camera.lookAt(playerChar.position.x, playerChar.position.y + 1, playerChar.position.z);
    }

    npcCars.forEach(npc => {
      npc.mesh.position.z -= npc.speed * dt;
      if (npc.mesh.position.z < car.position.z - 400) npc.mesh.position.z = car.position.z + 200;
    });

    renderer.render(scene, camera);
  }

  // ============ تشغيل اللعبة عند النقر ============
  const startBtn = document.getElementById('start-btn');
  const startScreen = document.getElementById('start-screen');

  function startGameDirectly(e) {
    if (e) e.preventDefault();
    audio.init();
    startScreen.style.display = 'none';
    gameStarted = true;
  }

  startBtn.addEventListener('click', startGameDirectly);
  startBtn.addEventListener('touchstart', startGameDirectly);

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animate();
});
</script>
</body>
</html>

