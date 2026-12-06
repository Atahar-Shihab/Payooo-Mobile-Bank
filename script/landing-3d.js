/**
 * Payoo 3D Ambient Visual Engine (Three.js / WebGL)
 * Renders an understated, tactile Payoo Platinum card with subtle lighting
 * and soft ambient depth points that follow pointer parallax.
 */

(() => {
  const canvas = document.querySelector("#cinematic-canvas");
  if (!canvas) return;

  const hasWebGL = (() => {
    try {
      const glCanvas = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (glCanvas.getContext("webgl") || glCanvas.getContext("experimental-webgl")));
    } catch {
      return false;
    }
  })();

  if (!hasWebGL || typeof THREE === "undefined") {
    const container = document.querySelector("#cinematic-canvas-container");
    if (container) container.classList.add("has-fallback");
    return;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0c0b1a, 0.055);

  let width = window.innerWidth;
  let height = window.innerHeight;

  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
  camera.position.set(0, 0.25, 7.6);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  // Restrained studio lighting (warm key + soft cool fill)
  const ambientLight = new THREE.AmbientLight(0x28244a, 1.35);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xdcd8ff, 1.75);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x6955f6, 0.9);
  fillLight.position.set(-5, -4, -3);
  scene.add(fillLight);

  const cardGroup = new THREE.Group();
  scene.add(cardGroup);

  function createCardTexture(isBack = false) {
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 1024;
    texCanvas.height = 640;
    const ctx = texCanvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 1024, 640);
    if (!isBack) {
      gradient.addColorStop(0, "#1c193a");
      gradient.addColorStop(0.55, "#2b2466");
      gradient.addColorStop(1, "#121029");
    } else {
      gradient.addColorStop(0, "#16132e");
      gradient.addColorStop(1, "#0f0d20");
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle hairline border inset
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, 988, 604);

    // Quiet radial light wash in top corner
    const cornerWash = ctx.createRadialGradient(840, 120, 10, 840, 120, 420);
    cornerWash.addColorStop(0, "rgba(105, 85, 246, 0.25)");
    cornerWash.addColorStop(1, "transparent");
    ctx.fillStyle = cornerWash;
    ctx.fillRect(0, 0, 1024, 640);

    if (!isBack) {
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 50px Manrope, sans-serif";
      ctx.fillText("pay", 72, 102);
      ctx.fillStyle = "#8d7eff";
      ctx.fillText("oo", 156, 102);

      ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
      ctx.font = "700 20px 'DM Sans', sans-serif";
      ctx.fillText("PLATINUM DEBIT", 72, 138);

      // Contactless arcs
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 3.5;
      for (const r of [14, 24, 34]) {
        ctx.beginPath();
        ctx.arc(920, 95, r, -Math.PI / 3.2, Math.PI / 3.2);
        ctx.stroke();
      }

      // Brushed metal chip
      const chipGrad = ctx.createLinearGradient(72, 200, 175, 282);
      chipGrad.addColorStop(0, "#f6d87d");
      chipGrad.addColorStop(1, "#d1a33a");
      ctx.fillStyle = chipGrad;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(72, 200, 102, 78, 10);
        ctx.fill();
      } else {
        ctx.fillRect(72, 200, 102, 78);
      }

      ctx.strokeStyle = "rgba(90, 60, 10, 0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(86, 214, 74, 50);

      // Currency mark
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.font = "700 48px Manrope, sans-serif";
      ctx.fillText("BDT", 860, 260);

      // Masked PAN
      ctx.fillStyle = "#f4f3ff";
      ctx.font = "600 36px 'DM Sans', monospace";
      ctx.fillText("4532   ••••   ••••   9184", 72, 415);

      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.font = "700 17px 'DM Sans', sans-serif";
      ctx.fillText("CARDHOLDER", 72, 508);
      ctx.fillText("VALID THRU", 720, 508);

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 24px Manrope, sans-serif";
      ctx.fillText("SHIHAB ATAHAR", 72, 545);
      ctx.fillText("10/29", 720, 545);
    }

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    return texture;
  }

  function createRoundedBox(w, h, d, r) {
    const shape = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);

    return new THREE.ExtrudeGeometry(shape, {
      depth: d,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015
    });
  }

  const cardGeometry = createRoundedBox(3.55, 2.22, 0.035, 0.14);
  const frontTexture = createCardTexture(false);
  const cardMaterial = new THREE.MeshPhysicalMaterial({
    map: frontTexture,
    metalness: 0.3,
    roughness: 0.35,
    clearcoat: 0.5,
    clearcoatRoughness: 0.25
  });

  const cardMesh = new THREE.Mesh(cardGeometry, cardMaterial);
  cardMesh.rotation.y = 0.14;
  cardGroup.add(cardMesh);

  // Subtle floor grid dots (calm slate/indigo gradient without additive neon bloom)
  const cols = 32;
  const rows = 24;
  const count = cols * rows;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const colA = new THREE.Color(0x5245ba);
  const colB = new THREE.Color(0x2d6d68);

  let pIndex = 0;
  for (let ix = 0; ix < cols; ix++) {
    for (let iy = 0; iy < rows; iy++) {
      const u = ix / cols;
      const v = iy / rows;
      positions[pIndex * 3] = (u - 0.5) * 24;
      positions[pIndex * 3 + 1] = -3.1;
      positions[pIndex * 3 + 2] = (v - 0.5) * 18 - 2;

      const mixed = colA.clone().lerp(colB, u);
      colors[pIndex * 3] = mixed.r;
      colors[pIndex * 3 + 1] = mixed.g;
      colors[pIndex * 3 + 2] = mixed.b;
      pIndex++;
    }
  }

  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.065,
    vertexColors: true,
    transparent: true,
    opacity: 0.38
  });

  const particleField = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particleField);

  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  const handleResize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);

    if (width > 1024) {
      cardGroup.position.x = 2.05;
      cardGroup.scale.set(0.92, 0.92, 0.92);
    } else {
      cardGroup.position.x = 0;
      cardGroup.scale.set(0.72, 0.72, 0.72);
    }
  };
  window.addEventListener("resize", handleResize);
  handleResize();

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    cardGroup.position.y = Math.sin(t * 0.85) * 0.08;
    const targetRotY = mouseX * 0.22;
    const targetRotX = -mouseY * 0.14;

    cardGroup.rotation.y += (targetRotY - cardGroup.rotation.y) * 0.045;
    cardGroup.rotation.x += (targetRotX - cardGroup.rotation.x) * 0.045;
    cardGroup.rotation.z = Math.sin(t * 0.5) * 0.015;

    const posAttr = particleGeometry.attributes.position;
    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const u = ix / cols;
        const v = iy / rows;
        const wave = Math.sin(u * 5 + t * 0.7) * 0.25 + Math.cos(v * 4 + t * 0.55) * 0.22;
        posAttr.setY(idx, -3.15 + wave);
        idx++;
      }
    }
    posAttr.needsUpdate = true;

    camera.position.x += (mouseX * 0.2 - camera.position.x) * 0.03;
    camera.position.y += (0.22 + mouseY * 0.12 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
})();
