/**
 * Asteroid Constellation Map - Main Application
 *
 * A stunning 3D visualization of asteroids in our solar system,
 * connected like constellations, with real orbital mechanics.
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

import {
  dateToJulianDate,
  julianDateToDate,
  calculatePosition,
  generateOrbitPath,
  EARTH_ELEMENTS,
  J2000
} from './lib/orbitalMechanics.js';

import {
  asteroids,
  constellationConnections,
  groupColors,
  getAsteroidById
} from './data/asteroids.js';

// ============================================
// CONFIGURATION
// ============================================

const CONFIG = {
  // Scale factors for visualization
  scale: {
    distance: 15,      // AU to scene units
    asteroidSize: 0.08,
    sunSize: 0.5,
    earthSize: 0.15
  },

  // Visual settings
  bloom: {
    strength: 1.5,
    radius: 0.4,
    threshold: 0.2
  },

  // Animation
  animation: {
    orbitSpeed: 0.001,
    rotationSpeed: 0.0002
  },

  // Colors
  colors: {
    sun: 0xffdd00,
    earth: 0x4fa5ff,
    background: 0x000005
  },

  // Starfield
  stars: {
    count: 15000,
    size: 0.5,
    spread: 2000
  }
};

// ============================================
// APPLICATION STATE
// ============================================

const state = {
  currentDate: {
    year: 2024,
    month: 1,
    day: 1
  },
  julianDate: 0,
  isPlaying: true,
  timeSpeed: 1,
  showOrbits: true,
  showConnections: true,
  showLabels: true,
  showGlow: true,
  theme: 'cosmic',
  selectedAsteroid: null,
  asteroidPositions: new Map(),
  asteroidMeshes: new Map(),
  orbitLines: [],
  constellationLines: [],
  labelSprites: []
};

// ============================================
// THREE.JS SETUP
// ============================================

let scene, camera, renderer, composer, controls;
let sun, earth, earthOrbit;
let asteroidGroup, orbitGroup, constellationGroup, labelGroup;
let raycaster, mouse;

function initThreeJS() {
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(CONFIG.colors.background);
  scene.fog = new THREE.FogExp2(CONFIG.colors.background, 0.0015);

  // Camera
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    5000
  );
  camera.position.set(30, 20, 40);

  // Renderer
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  document.getElementById('canvas-container').appendChild(renderer.domElement);

  // Post-processing
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    CONFIG.bloom.strength,
    CONFIG.bloom.radius,
    CONFIG.bloom.threshold
  );
  composer.addPass(bloomPass);

  // Controls
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 5;
  controls.maxDistance = 200;
  controls.enablePan = true;

  // Raycaster for interaction
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();

  // Groups
  asteroidGroup = new THREE.Group();
  orbitGroup = new THREE.Group();
  constellationGroup = new THREE.Group();
  labelGroup = new THREE.Group();

  scene.add(asteroidGroup);
  scene.add(orbitGroup);
  scene.add(constellationGroup);
  scene.add(labelGroup);

  // Event listeners
  window.addEventListener('resize', onWindowResize);
  renderer.domElement.addEventListener('click', onMouseClick);
  renderer.domElement.addEventListener('mousemove', onMouseMove);
}

// ============================================
// STARFIELD
// ============================================

function createStarfield() {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(CONFIG.stars.count * 3);
  const colors = new Float32Array(CONFIG.stars.count * 3);
  const sizes = new Float32Array(CONFIG.stars.count);

  for (let i = 0; i < CONFIG.stars.count; i++) {
    const i3 = i * 3;

    // Random spherical distribution
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = CONFIG.stars.spread * (0.5 + Math.random() * 0.5);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);

    // Subtle color variations
    const colorChoice = Math.random();
    if (colorChoice < 0.7) {
      // White stars
      colors[i3] = 0.9 + Math.random() * 0.1;
      colors[i3 + 1] = 0.9 + Math.random() * 0.1;
      colors[i3 + 2] = 0.95 + Math.random() * 0.05;
    } else if (colorChoice < 0.85) {
      // Blue-ish stars
      colors[i3] = 0.7 + Math.random() * 0.2;
      colors[i3 + 1] = 0.8 + Math.random() * 0.2;
      colors[i3 + 2] = 1;
    } else {
      // Yellow-ish stars
      colors[i3] = 1;
      colors[i3 + 1] = 0.9 + Math.random() * 0.1;
      colors[i3 + 2] = 0.7 + Math.random() * 0.2;
    }

    sizes[i] = Math.random() * CONFIG.stars.size;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: CONFIG.stars.size,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
  });

  const stars = new THREE.Points(geometry, material);
  scene.add(stars);
}

// ============================================
// SUN
// ============================================

function createSun() {
  // Sun core
  const sunGeometry = new THREE.SphereGeometry(CONFIG.scale.sunSize, 32, 32);
  const sunMaterial = new THREE.MeshBasicMaterial({
    color: CONFIG.colors.sun
  });
  sun = new THREE.Mesh(sunGeometry, sunMaterial);
  scene.add(sun);

  // Sun glow
  const glowGeometry = new THREE.SphereGeometry(CONFIG.scale.sunSize * 2, 32, 32);
  const glowMaterial = new THREE.ShaderMaterial({
    uniforms: {
      viewVector: { value: camera.position }
    },
    vertexShader: `
      uniform vec3 viewVector;
      varying float intensity;
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec3 actual_normal = vec3(modelMatrix * vec4(normal, 0.0));
        intensity = pow(dot(normalize(viewVector), actual_normal), 2.0);
      }
    `,
    fragmentShader: `
      varying float intensity;
      void main() {
        vec3 glow = vec3(1.0, 0.8, 0.3) * intensity;
        gl_FragColor = vec4(glow, intensity * 0.5);
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true
  });
  const sunGlow = new THREE.Mesh(glowGeometry, glowMaterial);
  scene.add(sunGlow);

  // Sun light
  const sunLight = new THREE.PointLight(0xffffee, 2, 300);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  // Ambient light
  const ambientLight = new THREE.AmbientLight(0x222244, 0.5);
  scene.add(ambientLight);
}

// ============================================
// EARTH
// ============================================

function createEarth() {
  // Earth sphere
  const earthGeometry = new THREE.SphereGeometry(CONFIG.scale.earthSize, 32, 32);
  const earthMaterial = new THREE.MeshStandardMaterial({
    color: CONFIG.colors.earth,
    emissive: CONFIG.colors.earth,
    emissiveIntensity: 0.3
  });
  earth = new THREE.Mesh(earthGeometry, earthMaterial);
  scene.add(earth);

  // Earth orbit path
  const orbitPoints = generateOrbitPath(EARTH_ELEMENTS);
  const orbitGeometry = new THREE.BufferGeometry();
  const orbitPositions = [];

  orbitPoints.forEach(point => {
    orbitPositions.push(
      point.x * CONFIG.scale.distance,
      point.z * CONFIG.scale.distance,
      point.y * CONFIG.scale.distance
    );
  });

  orbitGeometry.setAttribute('position', new THREE.Float32BufferAttribute(orbitPositions, 3));

  const orbitMaterial = new THREE.LineBasicMaterial({
    color: 0x4fa5ff,
    transparent: true,
    opacity: 0.3
  });

  earthOrbit = new THREE.Line(orbitGeometry, orbitMaterial);
  orbitGroup.add(earthOrbit);
}

// ============================================
// ASTEROIDS
// ============================================

function createAsteroids() {
  asteroids.forEach(asteroid => {
    // Asteroid mesh with glow
    const size = CONFIG.scale.asteroidSize * (1 + Math.log10(Math.max(asteroid.diameter, 1)) * 0.3);
    const geometry = new THREE.SphereGeometry(size, 16, 16);

    const color = new THREE.Color(asteroid.color);
    const material = new THREE.MeshStandardMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.5,
      roughness: 0.8,
      metalness: 0.2
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData = { asteroid };
    asteroidGroup.add(mesh);
    state.asteroidMeshes.set(asteroid.id, mesh);

    // Orbit path
    if (state.showOrbits) {
      createOrbitPath(asteroid);
    }

    // Label
    createLabel(asteroid);
  });
}

function createOrbitPath(asteroid) {
  const orbitPoints = generateOrbitPath(asteroid, 180);
  const geometry = new THREE.BufferGeometry();
  const positions = [];

  orbitPoints.forEach(point => {
    positions.push(
      point.x * CONFIG.scale.distance,
      point.z * CONFIG.scale.distance,
      point.y * CONFIG.scale.distance
    );
  });

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

  const material = new THREE.LineBasicMaterial({
    color: asteroid.color,
    transparent: true,
    opacity: 0.15
  });

  const line = new THREE.Line(geometry, material);
  line.userData = { asteroidId: asteroid.id };
  orbitGroup.add(line);
  state.orbitLines.push(line);
}

function createLabel(asteroid) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  canvas.width = 256;
  canvas.height = 64;

  context.fillStyle = 'rgba(0, 0, 0, 0)';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.font = 'bold 24px Orbitron, sans-serif';
  context.fillStyle = '#ffffff';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(asteroid.designation, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: 0.8
  });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(4, 1, 1);
  sprite.userData = { asteroidId: asteroid.id };
  labelGroup.add(sprite);
  state.labelSprites.push(sprite);
}

// ============================================
// CONSTELLATION LINES
// ============================================

function createConstellationLines() {
  constellationConnections.forEach(connection => {
    const fromAsteroid = getAsteroidById(connection.from);
    const toAsteroid = getAsteroidById(connection.to);

    if (!fromAsteroid || !toAsteroid) return;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(6); // 2 vertices * 3 components

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const colors = groupColors[connection.group] || groupColors.inner_belt;
    const material = new THREE.LineBasicMaterial({
      color: colors.primary,
      transparent: true,
      opacity: 0.6,
      linewidth: 2
    });

    const line = new THREE.Line(geometry, material);
    line.userData = {
      fromId: connection.from,
      toId: connection.to,
      group: connection.group
    };

    constellationGroup.add(line);
    state.constellationLines.push(line);
  });
}

// ============================================
// UPDATE POSITIONS
// ============================================

function updatePositions() {
  const jd = state.julianDate;

  // Update Earth position
  const earthPos = calculatePosition(EARTH_ELEMENTS, jd);
  earth.position.set(
    earthPos.x * CONFIG.scale.distance,
    earthPos.z * CONFIG.scale.distance,
    earthPos.y * CONFIG.scale.distance
  );

  // Update asteroid positions
  asteroids.forEach(asteroid => {
    const pos = calculatePosition(asteroid, jd);
    state.asteroidPositions.set(asteroid.id, pos);

    const mesh = state.asteroidMeshes.get(asteroid.id);
    if (mesh) {
      mesh.position.set(
        pos.x * CONFIG.scale.distance,
        pos.z * CONFIG.scale.distance,
        pos.y * CONFIG.scale.distance
      );
    }
  });

  // Update label positions
  state.labelSprites.forEach(sprite => {
    const asteroidId = sprite.userData.asteroidId;
    const pos = state.asteroidPositions.get(asteroidId);
    if (pos) {
      sprite.position.set(
        pos.x * CONFIG.scale.distance,
        pos.z * CONFIG.scale.distance + 0.8,
        pos.y * CONFIG.scale.distance
      );
    }
  });

  // Update constellation lines
  state.constellationLines.forEach(line => {
    const fromPos = state.asteroidPositions.get(line.userData.fromId);
    const toPos = state.asteroidPositions.get(line.userData.toId);

    if (fromPos && toPos) {
      const positions = line.geometry.attributes.position.array;
      positions[0] = fromPos.x * CONFIG.scale.distance;
      positions[1] = fromPos.z * CONFIG.scale.distance;
      positions[2] = fromPos.y * CONFIG.scale.distance;
      positions[3] = toPos.x * CONFIG.scale.distance;
      positions[4] = toPos.z * CONFIG.scale.distance;
      positions[5] = toPos.y * CONFIG.scale.distance;
      line.geometry.attributes.position.needsUpdate = true;
    }
  });
}

// ============================================
// UI UPDATES
// ============================================

function updateUI() {
  // Update date display
  const dateStr = `${state.currentDate.year}/${String(state.currentDate.month).padStart(2, '0')}/${String(state.currentDate.day).padStart(2, '0')}`;
  document.getElementById('display-date').textContent = dateStr;
  document.getElementById('julian-date').textContent = `JD ${state.julianDate.toFixed(1)}`;

  // Update stats
  document.getElementById('asteroid-count').textContent = asteroids.length;
  document.getElementById('connection-count').textContent = constellationConnections.length;
}

function updateInfoPanel(asteroid) {
  if (!asteroid) {
    document.getElementById('info-panel').classList.remove('visible');
    return;
  }

  const pos = state.asteroidPositions.get(asteroid.id);
  const period = Math.pow(asteroid.a, 1.5);

  document.getElementById('info-name').textContent = asteroid.name;
  document.getElementById('info-distance').textContent = `${pos ? pos.distance.toFixed(3) : '--'} AU`;
  document.getElementById('info-period').textContent = `${period.toFixed(2)} years`;
  document.getElementById('info-eccentricity').textContent = asteroid.e.toFixed(4);
  document.getElementById('info-inclination').textContent = `${asteroid.i.toFixed(2)}°`;
  document.getElementById('info-diameter').textContent = `${asteroid.diameter} km`;
  document.getElementById('info-discovery').textContent = `${asteroid.discoveryYear} (${asteroid.discoverer})`;

  document.getElementById('info-panel').classList.add('visible');
}

// ============================================
// EVENT HANDLERS
// ============================================

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseClick(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(asteroidGroup.children);

  if (intersects.length > 0) {
    const asteroid = intersects[0].object.userData.asteroid;
    state.selectedAsteroid = asteroid;
    updateInfoPanel(asteroid);
    highlightAsteroid(asteroid);
  }
}

function onMouseMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(asteroidGroup.children);

  document.body.style.cursor = intersects.length > 0 ? 'pointer' : 'default';
}

function highlightAsteroid(asteroid) {
  // Reset all asteroids
  state.asteroidMeshes.forEach((mesh, id) => {
    const a = asteroids.find(ast => ast.id === id);
    if (a) {
      mesh.material.emissiveIntensity = id === asteroid.id ? 1.5 : 0.5;
    }
  });

  // Highlight connected lines
  state.constellationLines.forEach(line => {
    const isConnected = line.userData.fromId === asteroid.id || line.userData.toId === asteroid.id;
    line.material.opacity = isConnected ? 1 : 0.3;
  });
}

// ============================================
// CONTROL PANEL HANDLERS
// ============================================

function setupControls() {
  // Date inputs
  document.getElementById('input-year').addEventListener('change', handleDateChange);
  document.getElementById('input-month').addEventListener('change', handleDateChange);
  document.getElementById('input-day').addEventListener('change', handleDateChange);

  // Update button
  document.getElementById('update-date-btn').addEventListener('click', handleDateChange);

  // Quick date buttons
  document.querySelectorAll('.quick-date-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const dateType = btn.dataset.date;
      if (dateType === 'today') {
        const now = new Date();
        state.currentDate = {
          year: now.getFullYear(),
          month: now.getMonth() + 1,
          day: now.getDate()
        };
      } else if (dateType === 'perihelion') {
        // Earth's perihelion (early January)
        state.currentDate = { year: state.currentDate.year, month: 1, day: 3 };
      } else if (dateType === 'aphelion') {
        // Earth's aphelion (early July)
        state.currentDate = { year: state.currentDate.year, month: 7, day: 4 };
      }
      syncDateInputs();
      updateJulianDate();
      updatePositions();
      updateUI();
    });
  });

  // Toggles
  document.getElementById('toggle-orbits').addEventListener('change', (e) => {
    state.showOrbits = e.target.checked;
    orbitGroup.visible = state.showOrbits;
  });

  document.getElementById('toggle-connections').addEventListener('change', (e) => {
    state.showConnections = e.target.checked;
    constellationGroup.visible = state.showConnections;
  });

  document.getElementById('toggle-labels').addEventListener('change', (e) => {
    state.showLabels = e.target.checked;
    labelGroup.visible = state.showLabels;
  });

  document.getElementById('toggle-glow').addEventListener('change', (e) => {
    state.showGlow = e.target.checked;
    composer.passes[1].enabled = state.showGlow;
  });

  // Theme buttons
  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.dataset.theme;
      document.body.setAttribute('data-theme', theme);
      state.theme = theme;
    });
  });

  // Animation controls - helper function to sync all play/pause buttons
  function updatePlayPauseState(isPlaying) {
    state.isPlaying = isPlaying;

    // Update sidebar buttons
    document.getElementById('btn-play').classList.toggle('active', isPlaying);
    document.getElementById('btn-pause').classList.toggle('active', !isPlaying);

    // Update date display buttons
    const stopBtn = document.getElementById('date-stop');
    const resumeBtn = document.getElementById('date-resume');

    if (isPlaying) {
      stopBtn.style.color = 'var(--text-muted)';
      stopBtn.style.borderColor = 'var(--border-subtle)';
      resumeBtn.style.color = 'var(--primary)';
      resumeBtn.style.borderColor = 'var(--primary)';
    } else {
      stopBtn.style.color = 'var(--primary)';
      stopBtn.style.borderColor = 'var(--primary)';
      resumeBtn.style.color = 'var(--text-muted)';
      resumeBtn.style.borderColor = 'var(--border-subtle)';
    }
  }

  // Sidebar animation controls
  document.getElementById('btn-play').addEventListener('click', () => {
    updatePlayPauseState(true);
  });

  document.getElementById('btn-pause').addEventListener('click', () => {
    updatePlayPauseState(false);
  });

  // Date display stop/resume controls
  document.getElementById('date-stop').addEventListener('click', () => {
    updatePlayPauseState(false);
  });

  document.getElementById('date-resume').addEventListener('click', () => {
    updatePlayPauseState(true);
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    const now = new Date();
    state.currentDate = {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate()
    };
    syncDateInputs();
    updateJulianDate();
    updatePositions();
    updateUI();

    // Reset camera
    camera.position.set(30, 20, 40);
    controls.reset();
  });

  // Speed slider
  document.getElementById('speed-slider').addEventListener('input', (e) => {
    state.timeSpeed = parseFloat(e.target.value);
    document.getElementById('speed-value').textContent = `${state.timeSpeed.toFixed(1)}x`;
  });

  // Zoom controls
  document.getElementById('zoom-in').addEventListener('click', () => {
    camera.position.multiplyScalar(0.8);
  });

  document.getElementById('zoom-out').addEventListener('click', () => {
    camera.position.multiplyScalar(1.25);
  });

  document.getElementById('zoom-reset').addEventListener('click', () => {
    camera.position.set(30, 20, 40);
    controls.reset();
  });

  // Info panel close
  document.getElementById('close-info').addEventListener('click', () => {
    document.getElementById('info-panel').classList.remove('visible');
    state.selectedAsteroid = null;

    // Reset highlights
    state.asteroidMeshes.forEach(mesh => {
      mesh.material.emissiveIntensity = 0.5;
    });
    state.constellationLines.forEach(line => {
      line.material.opacity = 0.6;
    });
  });

  // Instructions dismiss
  document.getElementById('dismiss-instructions').addEventListener('click', () => {
    document.getElementById('instructions').classList.add('hidden');
  });
}

function handleDateChange() {
  state.currentDate.year = parseInt(document.getElementById('input-year').value) || 2024;
  state.currentDate.month = Math.max(1, Math.min(12, parseInt(document.getElementById('input-month').value) || 1));
  state.currentDate.day = Math.max(1, Math.min(31, parseInt(document.getElementById('input-day').value) || 1));

  updateJulianDate();
  updatePositions();
  updateUI();
}

function syncDateInputs() {
  document.getElementById('input-year').value = state.currentDate.year;
  document.getElementById('input-month').value = state.currentDate.month;
  document.getElementById('input-day').value = state.currentDate.day;
}

function updateJulianDate() {
  state.julianDate = dateToJulianDate(
    state.currentDate.year,
    state.currentDate.month,
    state.currentDate.day
  );
}

// ============================================
// ANIMATION LOOP
// ============================================

function animate() {
  requestAnimationFrame(animate);

  // Update controls
  controls.update();

  // Time progression
  if (state.isPlaying) {
    state.julianDate += state.timeSpeed * 0.1;
    const date = julianDateToDate(state.julianDate);
    state.currentDate = date;
    syncDateInputs();
    updatePositions();
    updateUI();
  }

  // Rotate sun
  if (sun) {
    sun.rotation.y += 0.001;
  }

  // Render with post-processing
  if (state.showGlow) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}

// ============================================
// INITIALIZATION
// ============================================

async function init() {
  try {
    // Initialize Three.js
    initThreeJS();

    // Create scene elements
    createStarfield();
    createSun();
    createEarth();
    createAsteroids();
    createConstellationLines();

    // Initialize date
    const now = new Date();
    state.currentDate = {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate()
    };
    syncDateInputs();
    updateJulianDate();
    updatePositions();
    updateUI();

    // Setup controls
    setupControls();

    // Hide loading screen
    setTimeout(() => {
      document.getElementById('loading-screen').classList.add('hidden');
    }, 2000);

    // Start animation
    animate();

  } catch (error) {
    console.error('Initialization error:', error);
    document.querySelector('.loading-text').textContent = 'ERROR LOADING';
    document.querySelector('.loading-subtext').textContent = error.message;
  }
}

// Start the application
init();
