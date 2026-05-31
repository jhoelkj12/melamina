// --- CONFIGURATION CONSTANTS & DATA ---
const furnitureTemplates = {
  estanteria: {
    name: 'Estantería',
    icon: 'fa-bars',
    limits: {
      height: { min: 60, max: 240, step: 10, default: 180 },
      width: { min: 30, max: 120, step: 5, default: 80 },
      depth: { min: 20, max: 60, step: 5, default: 35 }
    },
    basePrice: 120
  },
  ropero: {
    name: 'Ropero',
    icon: 'fa-door-closed',
    limits: {
      height: { min: 150, max: 260, step: 10, default: 200 },
      width: { min: 60, max: 180, step: 10, default: 120 },
      depth: { min: 45, max: 70, step: 5, default: 60 }
    },
    basePrice: 280
  },
  escritorio: {
    name: 'Escritorio',
    icon: 'fa-laptop',
    limits: {
      height: { min: 70, max: 85, step: 1, default: 75 },
      width: { min: 80, max: 160, step: 5, default: 120 },
      depth: { min: 50, max: 80, step: 5, default: 60 }
    },
    basePrice: 150
  },
  cocina: {
    name: 'Alacena de Cocina',
    icon: 'fa-kitchen-set',
    limits: {
      height: { min: 60, max: 90, step: 5, default: 80 },
      width: { min: 30, max: 120, step: 5, default: 80 },
      depth: { min: 30, max: 65, step: 5, default: 35 }
    },
    basePrice: 180
  },
  zapatero: {
    name: 'Zapatero',
    icon: 'fa-shoe-prints',
    limits: {
      height: { min: 80, max: 150, step: 10, default: 120 },
      width: { min: 40, max: 100, step: 5, default: 80 },
      depth: { min: 18, max: 35, step: 1, default: 24 }
    },
    basePrice: 160
  }
};

const optionsMetadata = {
  colors: {
    blanco: { name: 'Blanco Premium', cost: 45, hex: '#fcfcfc', theme: 'light' },
    roble: { name: 'Roble Bardolino', cost: 65, hex: '#cbab7d', theme: 'wood' },
    nogal: { name: 'Nogal Terracina', cost: 70, hex: '#553b26', theme: 'wood' },
    wenge: { name: 'Wengé Ceniza', cost: 75, hex: '#211c19', theme: 'wood' },
    gris: { name: 'Gris Grafito', cost: 68, hex: '#3b4252', theme: 'dark' }
  },
  edges: {
    'pvc-delgado': { name: 'PVC Delgado (0.4mm)', cost: 4 },
    'pvc-grueso': { name: 'PVC Grueso (2.0mm)', cost: 8 },
    'abs-premium': { name: 'ABS Premium (1.0mm)', cost: 7 },
    'sin-borde': { name: 'Sin Borde', cost: 0 }
  },
  fronts: {
    liso: { name: 'Frente Liso', cost: 0 },
    ranurado: { name: 'Frente Ranurado', cost: 45 },
    moldura: { name: 'Frente con Moldura', cost: 55 },
    shaker: { name: 'Frente Tipo Shaker', cost: 65 }
  },
  handles: {
    ninguno: { name: 'Push to Open', cost: 15, hex: 'transparent' },
    negro: { name: 'Barra Negro Mate', cost: 12, hex: '#111827' },
    dorado: { name: 'Dorado Cepillado', cost: 20, hex: '#d4af37' },
    plata: { name: 'Acero Cepillado', cost: 10, hex: '#cbd5e1' },
    gola: { name: 'Perfil Gola Oculto', cost: 35, hex: '#475569' }
  }
};

// --- APP CURRENT STATE ---
let currentState = {
  type: 'estanteria',
  height: 180,
  width: 80,
  depth: 35,
  color: 'roble',
  edge: 'pvc-grueso',
  front: 'liso',
  handle: 'negro',
  doorsOpen: false
};

// --- CART STATE ---
let cart = JSON.parse(localStorage.getItem('mobiliart_cart')) || [];

// --- VIEWPORT ROTATION STATE ---
let rotX = -12;
let rotY = -35;
let isDragging = false;
let startX, startY;
let isAutoRotating = true;
let autoRotateAnimFrame;

// --- DOM ELEMENTS ---
const viewport = document.getElementById('viewport');
const scene3D = document.getElementById('scene-3d');
const mueble3D = document.getElementById('mueble-3d');
const shadow3D = document.getElementById('shadow-3d');
const priceValue = document.getElementById('price-value');

// Sliders
const inputHeight = document.getElementById('input-height');
const inputWidth = document.getElementById('input-width');
const inputDepth = document.getElementById('input-depth');
const valHeight = document.getElementById('val-height');
const valWidth = document.getElementById('val-width');
const valDepth = document.getElementById('val-depth');
const limitHeightMin = document.getElementById('limit-height-min');
const limitHeightMax = document.getElementById('limit-height-max');
const limitWidthMin = document.getElementById('limit-width-min');
const limitWidthMax = document.getElementById('limit-width-max');
const limitDepthMin = document.getElementById('limit-depth-min');
const limitDepthMax = document.getElementById('limit-depth-max');

// Buttons
const btnAutoRotate = document.getElementById('btn-auto-rotate');
const btnResetView = document.getElementById('btn-reset-view');
const btnToggleDoors = document.getElementById('btn-toggle-doors');
const btnAddQuote = document.getElementById('btn-add-quote');

// Cart Drawer elements
const cartDrawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('overlay');
const btnOpenCart = document.getElementById('btn-open-cart');
const btnCloseCart = document.getElementById('btn-close-cart');
const cartBadge = document.getElementById('cart-badge');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalVal = document.getElementById('cart-total-val');
const btnCheckoutModal = document.getElementById('btn-checkout-modal');

// Quotation Modal elements
const quoteModal = document.getElementById('quote-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnSimulatePdf = document.getElementById('btn-simulate-pdf');
const btnSubmitWhatsapp = document.getElementById('btn-submit-whatsapp');
const clientName = document.getElementById('client-name');
const clientPhone = document.getElementById('client-phone');
const clientEmail = document.getElementById('client-email');
const clientCity = document.getElementById('client-city');

// Toast & recommendations
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const recommendationsContainer = document.getElementById('recommendations-container');

// --- INIT APP ---
function init() {
  setupEventListeners();
  loadCart();
  updateFormLimits();
  updateActiveSelectionClasses();
  calculatePrice();
  render3D();
  checkRecommendations();
  startAutoRotation();
}

// --- CORE UTILITY: RENDER 3D SHAPE EXTENDED PLANK ---
function build3DPlank(w, h, d, x, y, z, className = '', customStyles = '') {
  // Dimension conversion: 1cm = 2.0px
  const scale = 2.0;
  const pw = w * scale;
  const ph = h * scale;
  const pd = d * scale;
  const px = x * scale;
  const py = y * scale;
  const pz = z * scale;

  return `
    <div class="panel-3d ${className}" style="--w: ${pw}; --h: ${ph}; --d: ${pd}; --x: ${px}; --y: ${py}; --z: ${pz}; ${customStyles}">
      <div class="face face-front"></div>
      <div class="face face-back"></div>
      <div class="face face-left"></div>
      <div class="face face-right"></div>
      <div class="face face-top"></div>
      <div class="face face-bottom"></div>
    </div>
  `;
}

// --- CORE UTILITY: RENDER DOOR WITH HINGES AND HANDLE ---
function build3DDoor(w, h, d, x, y, z, hingeSide = 'left', isOpen = false, className = '', handleType = 'negro') {
  const scale = 2.0;
  const pw = w * scale;
  const ph = h * scale;
  const pd = d * scale;
  const px = x * scale;
  const py = y * scale;
  const pz = z * scale;

  const handleColor = optionsMetadata.handles[handleType].hex;
  let handleHtml = '';

  if (handleType !== 'ninguno') {
    let tx = 0;
    let ty = 0;
    let tz = (d / 2) + 0.1; // slide in front of door
    let handleClass = '';

    if (handleType === 'negro' || handleType === 'plata') {
      // vertical bar handle
      tx = hingeSide === 'left' ? w - 4 : 4;
      ty = h / 2 - 30; // vertical center shift
      handleClass = 'handle-bar-vertical';
    } else if (handleType === 'dorado') {
      // gold circular knob
      tx = hingeSide === 'left' ? w - 5 : 5;
      ty = h / 2 - 7;
      handleClass = 'handle-knob';
    } else if (handleType === 'gola') {
      // integrated gola at top of door
      tx = 0;
      ty = 0;
      handleClass = 'handle-gola';
    }

    handleHtml = `<div class="tirador-3d ${handleClass}" style="--tx: ${tx * scale}px; --ty: ${ty * scale}px; --tz: ${tz * scale}px; --handle-color: ${handleColor};"></div>`;
  }

  const doorClass = `door-container-3d hinge-${hingeSide} ${isOpen ? 'open' : ''}`;

  return `
    <div class="${doorClass}" style="--w: ${pw}; --h: ${ph}; --d: ${pd}; --x: ${px}; --y: ${py}; --z: ${pz}">
      <div class="panel-3d ${className}" style="--w: ${pw}; --h: ${ph}; --d: ${pd}; --x: 0; --y: 0; --z: 0">
        <div class="face face-front"></div>
        <div class="face face-back"></div>
        <div class="face face-left"></div>
        <div class="face face-right"></div>
        <div class="face face-top"></div>
        <div class="face face-bottom"></div>
      </div>
      ${handleHtml}
    </div>
  `;
}

// --- RENDER FURNITURE MESH ON VIEWPORT ---
function render3D() {
  const { type, height: h, width: w, depth: d, color, edge, front, handle, doorsOpen } = currentState;
  
  // Set melamine colors on the 3D canvas container
  mueble3D.className = `mueble-3d melamine-${color} canto-${edge}`;
  
  // Update Floor projection shadow width & depth
  shadow3D.style.setProperty('--w', w * 2.0);
  shadow3D.style.setProperty('--d', d * 2.0);
  shadow3D.style.setProperty('--x', 0);
  shadow3D.style.setProperty('--z', 0);

  let htmlContent = '';
  const thickness = 1.8; // 18mm thickness

  if (type === 'estanteria') {
    // 2 outer sides
    htmlContent += build3DPlank(thickness, h, d, -w / 2, -h / 2, 0, 'part-side-left');
    htmlContent += build3DPlank(thickness, h, d, w / 2 - thickness, -h / 2, 0, 'part-side-right');
    // Top & Bottom boards
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, -h / 2, 0, 'part-top');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, h / 2 - thickness, 0, 'part-base');
    
    // Adjustable Shelves (Spaced based on height)
    const shelfCount = Math.max(1, Math.floor(h / 40) - 1);
    for (let i = 1; i <= shelfCount; i++) {
      const yPos = -h / 2 + thickness + i * (h - thickness * 2) / (shelfCount + 1);
      htmlContent += build3DPlank(w - (thickness * 2), thickness, d - 1.5, -w / 2 + thickness, yPos, 0.75, 'part-shelf');
    }
    // Thin MDF Back Panel
    htmlContent += build3DPlank(w, h, 0.3, -w / 2, -h / 2, -d / 2, 'part-back', 'background-color: #5c4033; filter: brightness(0.6);');

  } else if (type === 'ropero') {
    // Structural Outer Frame
    htmlContent += build3DPlank(thickness, h, d, -w / 2, -h / 2, 0, 'part-side-left');
    htmlContent += build3DPlank(thickness, h, d, w / 2 - thickness, -h / 2, 0, 'part-side-right');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, -h / 2, 0, 'part-top');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, h / 2 - thickness, 0, 'part-base');
    
    // Vertical interior Divider splits closet in two halves
    const dividerWidth = w - (thickness * 2);
    htmlContent += build3DPlank(thickness, h - (thickness * 2), d - 2, -thickness / 2, -h / 2 + thickness, 1, 'part-divider');

    // Right Half: 3 inner shelves
    const halfW = (w - thickness * 3) / 2;
    const rightShelfX = thickness / 2;
    for (let i = 1; i <= 3; i++) {
      const yPos = -h / 2 + thickness + i * (h - thickness * 2) / 4;
      htmlContent += build3DPlank(halfW, thickness, d - 3, rightShelfX, yPos, 1.5, 'part-shelf-int');
    }

    // Left Half: Hanging metal rail
    const leftRailX = -w / 2 + thickness;
    const railW = halfW;
    const railY = -h / 2 + 35; // 35cm below top board
    // Cylindrical visualizer (simplified thin horizontal bar)
    htmlContent += build3DPlank(railW, 1.5, 1.5, leftRailX, railY, 0, 'part-rail', 'background: linear-gradient(90deg, #94a3b8, #cbd5e1, #64748b); box-shadow: 0 0 10px rgba(255,255,255,0.4);');

    // 2 Doors closing front (left hinged and right hinged)
    const doorW = (w - 0.6) / 2;
    const doorH = h - 0.8;
    const doorY = -h / 2 + 0.4;
    const doorZ = d / 2 + 0.1;
    const doorStyle = `front-${front}`;

    htmlContent += build3DDoor(doorW, doorH, thickness, -w / 2 + 0.2, doorY, doorZ, 'left', doorsOpen, doorStyle, handle);
    htmlContent += build3DDoor(doorW, doorH, thickness, 0.1, doorY, doorZ, 'right', doorsOpen, doorStyle, handle);

    // MDF Back Panel
    htmlContent += build3DPlank(w, h, 0.3, -w / 2, -h / 2, -d / 2, 'part-back', 'background-color: #5c4033; filter: brightness(0.6);');

  } else if (type === 'escritorio') {
    // Desktop Board (Thicker 25mm melamine)
    const topThickness = 2.5;
    htmlContent += build3DPlank(w, topThickness, d, -w / 2, -h / 2, 0, 'part-top-desk');
    
    // Left Support Leg
    htmlContent += build3DPlank(topThickness, h - topThickness, d, -w / 2, -h / 2 + topThickness, 0, 'part-side-left');
    
    // Right Support Leg
    htmlContent += build3DPlank(topThickness, h - topThickness, d, w / 2 - topThickness, -h / 2 + topThickness, 0, 'part-side-right');
    
    // Structuring Modesty Panel (faldón) at the back
    htmlContent += build3DPlank(w - (topThickness * 2), h * 0.4, thickness, -w / 2 + topThickness, -h / 2 + topThickness, -d / 2 + 10, 'part-faldon');

    // Cajonera (Optional stacked drawers for width >= 100cm)
    if (w >= 100) {
      const cabinetW = 35;
      const cabinetH = h - topThickness - 10;
      const cabinetX = w / 2 - cabinetW - 5;
      const cabinetY = -h / 2 + topThickness;
      
      // Outer shell of drawer unit
      htmlContent += build3DPlank(cabinetW, cabinetH, d - 4, cabinetX, cabinetY, 2, 'part-drawer-box');
      
      // Drawers fronts (3 stack)
      const drH = (cabinetH - thickness * 2) / 3;
      for (let i = 0; i < 3; i++) {
        const drY = cabinetY + thickness + i * drH;
        const frontStyle = `front-${front}`;
        const scale = 2.0;

        // Draw Front Panel
        htmlContent += build3DPlank(cabinetW - 0.8, drH - 0.4, thickness, cabinetX + 0.4, drY + 0.2, d / 2 + 0.1, `part-drawer-front ${frontStyle}`);
        
        // Handles centered horizontally on each drawer front
        if (handle !== 'ninguno') {
          const handleColor = optionsMetadata.handles[handle].hex;
          const tx = (cabinetX + cabinetW / 2 - 60 / 2); // Center x
          const ty = drY + drH / 2 - 4; // Center y
          const tz = d / 2 + thickness + 0.1;
          htmlContent += `<div class="tirador-3d handle-bar-horizontal" style="--tx: ${tx * scale}px; --ty: ${ty * scale}px; --tz: ${tz * scale}px; --handle-color: ${handleColor}; --w: 120px; --h: 8px;"></div>`;
        }
      }
    }

  } else if (type === 'cocina') {
    // Alacena / Kitchen Module
    htmlContent += build3DPlank(thickness, h, d, -w / 2, -h / 2, 0, 'part-side-left');
    htmlContent += build3DPlank(thickness, h, d, w / 2 - thickness, -h / 2, 0, 'part-side-right');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, -h / 2, 0, 'part-top');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, h / 2 - 10 - thickness, 0, 'part-base');
    
    // Bottom plinth zocalo
    htmlContent += build3DPlank(w - (thickness * 2), 10, thickness, -w / 2 + thickness, h / 2 - 10, d / 2 - 3, 'part-zocalo', 'filter: brightness(0.7);');

    // 1 Interior shelf
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d - 2, -w / 2 + thickness, -h / 2 + h / 2, 1, 'part-shelf');

    // 2 Doors front
    const doorW = (w - 0.6) / 2;
    const doorH = h - 10.8;
    const doorY = -h / 2 + 0.4;
    const doorZ = d / 2 + 0.1;
    const doorStyle = `front-${front}`;

    htmlContent += build3DDoor(doorW, doorH, thickness, -w / 2 + 0.2, doorY, doorZ, 'left', doorsOpen, doorStyle, handle);
    htmlContent += build3DDoor(doorW, doorH, thickness, 0.1, doorY, doorZ, 'right', doorsOpen, doorStyle, handle);

    // MDF Back Panel
    htmlContent += build3DPlank(w, h - 10, 0.3, -w / 2, -h / 2, -d / 2, 'part-back', 'background-color: #5c4033; filter: brightness(0.6);');

  } else if (type === 'zapatero') {
    // Shoe Cabinet
    htmlContent += build3DPlank(thickness, h, d, -w / 2, -h / 2, 0, 'part-side-left');
    htmlContent += build3DPlank(thickness, h, d, w / 2 - thickness, -h / 2, 0, 'part-side-right');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, -h / 2, 0, 'part-top');
    htmlContent += build3DPlank(w - (thickness * 2), thickness, d, -w / 2 + thickness, h / 2 - thickness, 0, 'part-base');
    
    // Slanted shoe racks divisions (tilting draws) - say 3 layers
    const blockH = (h - thickness * 2) / 3;
    for (let i = 0; i < 3; i++) {
      const drY = -h / 2 + thickness + i * blockH;
      const frontStyle = `front-${front}`;
      const dH = blockH - 0.6;
      const scale = 2.0;

      // Tilting shoe front panel
      // Applying a tilting hinge system (adds dynamic tilt class)
      const doorOpenRot = doorsOpen ? 'transform: rotateX(45deg); transform-origin: bottom center;' : '';
      
      htmlContent += `
        <div class="door-container-3d" style="--w: ${(w - thickness * 2 - 0.4) * scale}; --h: ${dH * scale}; --d: ${thickness * scale}; --x: ${(-w / 2 + thickness + 0.2) * scale}px; --y: ${(drY + 0.3) * scale}px; --z: ${(d / 2 + 0.1) * scale}px; transition: transform 0.6s ease; ${doorOpenRot}">
          <div class="panel-3d ${frontStyle}" style="--w: ${(w - thickness * 2 - 0.4) * scale}; --h: ${dH * scale}; --d: ${thickness * scale}; --x: 0; --y: 0; --z: 0">
            <div class="face face-front"></div>
            <div class="face face-back"></div>
            <div class="face face-left"></div>
            <div class="face face-right"></div>
            <div class="face face-top"></div>
            <div class="face face-bottom"></div>
          </div>
          ${handle !== 'ninguno' ? `
            <div class="tirador-3d handle-bar-horizontal" style="--tx: ${(w / 2 - thickness - 6) * scale}px; --ty: ${4 * scale}px; --tz: ${(thickness / 2 + 0.1) * scale}px; --handle-color: ${optionsMetadata.handles[handle].hex}; --w: 120px; --h: 8px;"></div>
          ` : ''}
        </div>
      `;
    }

    // MDF Back Panel
    htmlContent += build3DPlank(w, h, 0.3, -w / 2, -h / 2, -d / 2, 'part-back', 'background-color: #5c4033; filter: brightness(0.6);');
  }

  mueble3D.innerHTML = htmlContent;

  // Re-bind interactive door clicking features inside viewport
  const doorNodes = mueble3D.querySelectorAll('.door-container-3d');
  doorNodes.forEach(node => {
    node.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid triggering grab rotation
      node.classList.toggle('open');
      showToast('Abriendo / cerrando puerta interactiva');
    });
  });
}

// --- DETAILED COST & MATERIALS BREAKDOWN CALCULATION ---
function calculateMaterialsAndPrice() {
  const { type, height: h, width: w, depth: d, color, edge, front, handle } = currentState;
  const base = furnitureTemplates[type];

  // 1. Get raw unit costs
  const cMelamine = optionsMetadata.colors[color].cost;
  const cEdge = optionsMetadata.edges[edge].cost;
  const cFront = optionsMetadata.fronts[front].cost;
  const cHandle = optionsMetadata.handles[handle].cost;

  // 2. Geometry calculations (Melamine sheet square meters)
  let m2 = 0;
  let edgeMeters = 0;
  let handlesCount = 0;
  let baseHingesCount = 0;
  let sliderTracksCost = 0;

  const w_m = w / 100;
  const h_m = h / 100;
  const d_m = d / 100;

  if (type === 'estanteria') {
    // 2 sides: h * d
    m2 += 2 * (h_m * d_m);
    // top & base: w * d
    m2 += 2 * (w_m * d_m);
    // adjustable shelves: Math.floor(h/40)-1
    const sCount = Math.max(1, Math.floor(h / 40) - 1);
    m2 += sCount * (w_m * d_m);
    // Backing MDF (cheap sheet - we assume 1/3 of full melamine cost)
    m2 += (h_m * w_m) * 0.35;

    // Edge banding (mostly front exposed layers of edges)
    edgeMeters += (2 * h_m) + (2 * w_m) + (sCount * w_m);

  } else if (type === 'ropero') {
    // Shell
    m2 += 2 * (h_m * d_m); // Sides
    m2 += 2 * (w_m * d_m); // Top/Bottom
    m2 += h_m * d_m; // Vertical Divider
    const halfW = w_m / 2;
    m2 += 3 * (halfW * d_m); // Shelves
    m2 += (h_m * w_m) * 0.35; // Backing MDF
    
    // Doors
    const doorsArea = 2 * (h_m * halfW);
    m2 += doorsArea;

    // Hardware
    handlesCount = 2;
    baseHingesCount = Math.max(4, Math.floor(h / 60) * 2); // 2 hinges per door minimum, 3 if tall

    // Edging
    edgeMeters += (2 * h_m) + (2 * w_m) + (3 * halfW); // Shell
    edgeMeters += 2 * (2 * (h_m + halfW)); // Doors perimeters

  } else if (type === 'escritorio') {
    // Desktop top
    m2 += w_m * d_m;
    // Side support legs
    m2 += 2 * (h_m * d_m);
    // Modesty Panel
    m2 += w_m * (h_m * 0.4);

    // Optional Draw cabinet stack
    if (w >= 100) {
      m2 += 0.85; // Solid block melamine allowance
      handlesCount += 3; // 3 drawers
      sliderTracksCost += 3 * 15; // Drawer tracks herraje
    }

    // Edging
    edgeMeters += (2 * w_m) + (4 * h_m) + (w_m * 0.4);
    if (w >= 100) edgeMeters += 6; // Drawer perimeters

  } else if (type === 'cocina') {
    // Kitchen Cabinet
    m2 += 2 * (h_m * d_m); // Sides
    m2 += 2 * (w_m * d_m); // Top/Bottom
    m2 += w_m * d_m; // Internal shelf
    m2 += w_m * 0.1; // Plinth
    m2 += (h_m * w_m) * 0.35; // Backing MDF
    
    // Doors
    const halfW = w_m / 2;
    m2 += 2 * (h_m * halfW);

    // Hardware
    handlesCount = 2;
    baseHingesCount = 4;

    // Edging
    edgeMeters += (2 * h_m) + (2 * w_m) + w_m + w_m; // Shell
    edgeMeters += 2 * (2 * (h_m + halfW)); // Doors

  } else if (type === 'zapatero') {
    m2 += 2 * (h_m * d_m); // Sides
    m2 += 2 * (w_m * d_m); // Top/Base
    m2 += (h_m * w_m) * 0.35; // Backing MDF
    
    // 3 tilting drawer fronts
    const drH = h_m / 3;
    m2 += 3 * (w_m * drH);
    m2 += 3 * (w_m * d_m * 0.6); // Slanted internal slots

    // Hardware
    handlesCount = 3;
    sliderTracksCost += 3 * 30; // Shoe hinges mechanisms (compás zapatero)

    // Edging
    edgeMeters += (2 * h_m) + (2 * w_m);
    edgeMeters += 3 * (2 * (drH + w_m));
  }

  // 3. Calculation rates aggregation
  const melamineCostVal = m2 * cMelamine;
  const edgeCostVal = edgeMeters * cEdge;
  
  // Handles cost
  let handleCostVal = 0;
  if (handle === 'gola') {
    handleCostVal = w_m * cHandle; // Gola pricing per meter
  } else {
    handleCostVal = handlesCount * cHandle;
  }

  // Doors premium front model styling
  const doorCount = (type === 'ropero' || type === 'cocina') ? 2 : (type === 'zapatero' ? 3 : 0);
  const frontStylingCost = doorCount * cFront;

  // Structural herrajes
  const hingesCostVal = baseHingesCount * 7.5; // Bisagra cangrejo rate S/. 7.5
  const baseScrewsKit = 25.0; // Pijas, minifix, shelf pins kit S/. 25
  const totalHardwareVal = hingesCostVal + baseScrewsKit + handleCostVal + sliderTracksCost;

  // Processing & Labour markup
  const labourRate = 0.22; // 22% processing cut
  const subTotal = base.basePrice + melamineCostVal + edgeCostVal + frontStylingCost + totalHardwareVal;
  const labourCostVal = subTotal * labourRate;

  const totalCalculated = subTotal + labourCostVal;

  return {
    total: Math.round(totalCalculated),
    breakdown: {
      melamine: Math.round(melamineCostVal),
      edge: Math.round(edgeCostVal),
      fronts: Math.round(frontStylingCost),
      hardware: Math.round(totalHardwareVal),
      assembly: Math.round(labourCostVal)
    },
    metrics: {
      m2: m2.toFixed(2),
      edgeMeters: edgeMeters.toFixed(1),
      handles: handlesCount,
      hinges: baseHingesCount
    }
  };
}

// Update DOM Price visualizer
function calculatePrice() {
  const data = calculateMaterialsAndPrice();
  priceValue.textContent = data.total.toFixed(2);
}

// --- INTELLIGENT DESIGN RECS ENGINE ---
function checkRecommendations() {
  const { type, height: h, width: w, depth: d, color, edge, front, handle } = currentState;
  recommendationsContainer.innerHTML = '';
  
  let recsHtml = '';

  // 1. Contrast warning for dark melamine
  if ((color === 'wenge' || color === 'gris') && (handle === 'negro' || handle === 'ninguno')) {
    recsHtml += `
      <div class="rec-item tip">
        <i class="fa-solid fa-lightbulb"></i>
        <span>✨ <strong>Contraste Premium:</strong> Elegiste un tono oscuro. Los tiradores <strong>Dorado Cepillado</strong> o <strong>Acero Cepillado</strong> contrastarán de forma increíble dando una estética moderna y lujosa.</span>
      </div>
    `;
  }

  // 2. Thick edge limits door front profile styling
  if (edge === 'pvc-grueso' && (front === 'moldura' || front === 'shaker')) {
    recsHtml += `
      <div class="rec-item info">
        <i class="fa-solid fa-circle-info"></i>
        <span>💡 <strong>Estética de cantos:</strong> El canto grueso de 2mm es súper resistente para puertas, pero visualmente armoniza de forma impecable con el modelo de <strong>Frente Liso</strong>. ¡Considera cambiarlo!</span>
      </div>
    `;
  }

  // 3. Spanning structural limits warnings
  if (type === 'estanteria' && w > 90) {
    recsHtml += `
      <div class="rec-item warning">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <span>⚠️ <strong>¡Alerta de Pandeo!</strong> Para una estantería de ${w} cm de ancho, repisas sin soporte central podrían doblarse con el peso de libros. Añade refuerzo posterior o repisas de 25mm.</span>
      </div>
    `;
  }

  if (type === 'escritorio' && w > 130) {
    recsHtml += `
      <div class="rec-item warning">
        <i class="fa-solid fa-wrench"></i>
        <span>🛠️ <strong>Refuerzo Escritorio:</strong> Con ${w} cm de ancho, tu escritorio necesita el faldón posterior (incluido en diseño) o pata intermedia para evitar vibraciones en la cubierta.</span>
      </div>
    `;
  }

  if (h > 220 && (type === 'ropero' || type === 'zapatero')) {
    recsHtml += `
      <div class="rec-item warning">
        <i class="fa-solid fa-shield-halved"></i>
        <span>🔒 <strong>Estabilidad requerida:</strong> Este mueble alto (${h} cm) requiere anclaje antivuelco obligatorio a la pared y un zócalo reforzado de 10 cm.</span>
      </div>
    `;
  }

  if (recsHtml === '') {
    recsHtml = `
      <div class="no-recs">
        <i class="fa-solid fa-circle-check" style="color: var(--success); font-size: 1.5rem; display: block; margin-bottom: 0.5rem;"></i>
        Tus opciones combinan de forma perfecta. ¡Diseño estructuralmente óptimo!
      </div>
    `;
  }

  recommendationsContainer.innerHTML = recsHtml;
}

// --- UPDATE LIMITS OF RANGE INPUTS REACTIVELY ---
function updateFormLimits() {
  const limits = furnitureTemplates[currentState.type].limits;

  // Altura
  inputHeight.min = limits.height.min;
  inputHeight.max = limits.height.max;
  inputHeight.step = limits.height.step;
  if (currentState.height < limits.height.min) currentState.height = limits.height.min;
  if (currentState.height > limits.height.max) currentState.height = limits.height.max;
  inputHeight.value = currentState.height;
  valHeight.textContent = `${currentState.height} cm`;
  limitHeightMin.textContent = `${limits.height.min} cm`;
  limitHeightMax.textContent = `${limits.height.max} cm`;

  // Ancho
  inputWidth.min = limits.width.min;
  inputWidth.max = limits.width.max;
  inputWidth.step = limits.width.step;
  if (currentState.width < limits.width.min) currentState.width = limits.width.min;
  if (currentState.width > limits.width.max) currentState.width = limits.width.max;
  inputWidth.value = currentState.width;
  valWidth.textContent = `${currentState.width} cm`;
  limitWidthMin.textContent = `${limits.width.min} cm`;
  limitWidthMax.textContent = `${limits.width.max} cm`;

  // Fondo
  inputDepth.min = limits.depth.min;
  inputDepth.max = limits.depth.max;
  inputDepth.step = limits.depth.step;
  if (currentState.depth < limits.depth.min) currentState.depth = limits.depth.min;
  if (currentState.depth > limits.depth.max) currentState.depth = limits.depth.max;
  inputDepth.value = currentState.depth;
  valDepth.textContent = `${currentState.depth} cm`;
  limitDepthMin.textContent = `${limits.depth.min} cm`;
  limitDepthMax.textContent = `${limits.depth.max} cm`;

  // Dynamic show/hide of front doors models and handles tab controls
  const handleSection = document.getElementById('handle-grid');
  const frontSection = document.getElementById('front-pattern-grid');
  const frontSectionTitle = document.getElementById('front-pattern-section');

  const cardHandleGola = document.getElementById('card-handle-gola');

  if (currentState.type === 'estanteria') {
    // Hide doors stylings and knobs for open shelf shelves
    frontSection.style.display = 'none';
    frontSectionTitle.style.display = 'none';
    handleSection.style.display = 'none';
  } else {
    frontSection.style.display = 'grid';
    frontSectionTitle.style.display = 'block';
    handleSection.style.display = 'grid';
  }

  // Escritorio has drawer handles but not Gola profile
  if (currentState.type === 'escritorio') {
    if (cardHandleGola) cardHandleGola.style.display = 'none';
    if (currentState.handle === 'gola') {
      currentState.handle = 'negro';
      updateActiveSelectionClasses();
    }
  } else {
    if (cardHandleGola) cardHandleGola.style.display = 'flex';
  }
}

// --- UPDATE ACTIVE BORDER CLASSES OF TAB CARDS ---
function updateActiveSelectionClasses() {
  // Furniture Type Cards
  document.querySelectorAll('[data-furniture]').forEach(card => {
    card.classList.toggle('active', card.dataset.furniture === currentState.type);
  });

  // Melamine Color Cards
  document.querySelectorAll('[data-color]').forEach(card => {
    card.classList.toggle('active', card.dataset.color === currentState.color);
  });

  // Edge Band Cards
  document.querySelectorAll('[data-edge]').forEach(card => {
    card.classList.toggle('active', card.dataset.edge === currentState.edge);
  });

  // Front Model Cards
  document.querySelectorAll('[data-front]').forEach(card => {
    card.classList.toggle('active', card.dataset.front === currentState.front);
  });

  // Handle Model Cards
  document.querySelectorAll('[data-handle]').forEach(card => {
    card.classList.toggle('active', card.dataset.handle === currentState.handle);
  });
}

// --- VIEWPORT ROTATION DRAG AND DROP ---
function startAutoRotation() {
  if (isAutoRotating) {
    cancelAnimationFrame(autoRotateAnimFrame);
    const loop = () => {
      if (isAutoRotating && !isDragging) {
        rotY += 0.25;
        scene3D.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }
      autoRotateAnimFrame = requestAnimationFrame(loop);
    };
    autoRotateAnimFrame = requestAnimationFrame(loop);
  }
}

// --- EVENT HANDLERS SETUP ---
function setupEventListeners() {
  // Configurator Tabs switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.panel-tab').forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      document.getElementById(tabId).classList.add('active');
    });
  });

  // Furniture Catalog selection click
  document.querySelectorAll('[data-furniture]').forEach(card => {
    card.addEventListener('click', () => {
      currentState.type = card.dataset.furniture;
      currentState.doorsOpen = false; // Reset door swing
      btnToggleDoors.classList.remove('active');
      
      // Auto-load template dimensions
      const limits = furnitureTemplates[currentState.type].limits;
      currentState.height = limits.height.default;
      currentState.width = limits.width.default;
      currentState.depth = limits.depth.default;

      updateFormLimits();
      updateActiveSelectionClasses();
      calculatePrice();
      render3D();
      checkRecommendations();
    });
  });

  // Color selection click
  document.querySelectorAll('[data-color]').forEach(card => {
    card.addEventListener('click', () => {
      currentState.color = card.dataset.color;
      updateActiveSelectionClasses();
      calculatePrice();
      render3D();
      checkRecommendations();
    });
  });

  // Edging selection click
  document.querySelectorAll('[data-edge]').forEach(card => {
    card.addEventListener('click', () => {
      currentState.edge = card.dataset.edge;
      updateActiveSelectionClasses();
      calculatePrice();
      render3D();
      checkRecommendations();
    });
  });

  // Front design model click
  document.querySelectorAll('[data-front]').forEach(card => {
    card.addEventListener('click', () => {
      currentState.front = card.dataset.front;
      updateActiveSelectionClasses();
      calculatePrice();
      render3D();
      checkRecommendations();
    });
  });

  // Knob/Handle model selection click
  document.querySelectorAll('[data-handle]').forEach(card => {
    card.addEventListener('click', () => {
      currentState.handle = card.dataset.handle;
      updateActiveSelectionClasses();
      calculatePrice();
      render3D();
      checkRecommendations();
    });
  });

  // Slider events (Real-time updates)
  inputHeight.addEventListener('input', () => {
    currentState.height = parseInt(inputHeight.value);
    valHeight.textContent = `${currentState.height} cm`;
    calculatePrice();
    render3D();
    checkRecommendations();
  });

  inputWidth.addEventListener('input', () => {
    currentState.width = parseInt(inputWidth.value);
    valWidth.textContent = `${currentState.width} cm`;
    calculatePrice();
    render3D();
    checkRecommendations();
  });

  inputDepth.addEventListener('input', () => {
    currentState.depth = parseInt(inputDepth.value);
    valDepth.textContent = `${currentState.depth} cm`;
    calculatePrice();
    render3D();
    checkRecommendations();
  });

  // 3D Toolbar features
  btnResetView.addEventListener('click', () => {
    rotX = -12;
    rotY = -35;
    scene3D.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    showToast('Ángulo de cámara restaurado');
  });

  btnAutoRotate.addEventListener('click', () => {
    isAutoRotating = !isAutoRotating;
    btnAutoRotate.classList.toggle('active', isAutoRotating);
    if (isAutoRotating) {
      startAutoRotation();
      showToast('Rotación automática activada');
    } else {
      cancelAnimationFrame(autoRotateAnimFrame);
      showToast('Rotación automática desactivada');
    }
  });
  // Auto-rotate starts active
  btnAutoRotate.classList.add('active');

  btnToggleDoors.addEventListener('click', () => {
    currentState.doorsOpen = !currentState.doorsOpen;
    btnToggleDoors.classList.toggle('active', currentState.doorsOpen);
    
    // Toggle active classes on 3D elements
    const doorContainers = mueble3D.querySelectorAll('.door-container-3d');
    doorContainers.forEach(d => {
      d.classList.toggle('open', currentState.doorsOpen);
    });

    // Also handle zapatero tilting drawers
    const zapatoDrawers = mueble3D.querySelectorAll('.zapato-door-container');
    // For zapateros we tilt using inline transform styles
    const tiltStyle = currentState.doorsOpen ? 'rotateX(45deg)' : 'rotateX(0deg)';
    
    showToast(currentState.doorsOpen ? 'Frentes abiertos' : 'Frentes cerrados');
    render3D(); // Rerender to apply
  });

  // --- MOUSE/TOUCH DRAG INTERACT FOR CAMERA ---
  viewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    viewport.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    rotY += dx * 0.45;
    rotX -= dy * 0.45;
    
    // Cap vertical angle rotation to avoid flipping
    rotX = Math.max(-80, Math.min(80, rotX));

    scene3D.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      viewport.style.cursor = 'grab';
    }
  });

  // Touch triggers
  viewport.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;

    rotY += dx * 0.45;
    rotX -= dy * 0.45;
    rotX = Math.max(-80, Math.min(80, rotX));

    scene3D.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // --- CART PANEL DRAW SLIDERS ---
  btnOpenCart.addEventListener('click', () => {
    cartDrawer.classList.add('open');
    overlay.classList.add('open');
  });

  btnCloseCart.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
    overlay.classList.remove('open');
  });

  overlay.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
    quoteModal.classList.remove('open');
    overlay.classList.remove('open');
  });

  // Add Item to Quotation cart list
  btnAddQuote.addEventListener('click', () => {
    const dataBreakdown = calculateMaterialsAndPrice();
    const typeLabel = furnitureTemplates[currentState.type].name;
    const colorLabel = optionsMetadata.colors[currentState.color].name;
    const edgeLabel = optionsMetadata.edges[currentState.edge].name;
    const frontLabel = optionsMetadata.fronts[currentState.front].name;
    const handleLabel = optionsMetadata.handles[currentState.handle].name;

    const cartItem = {
      id: Date.now(),
      type: currentState.type,
      typeName: typeLabel,
      height: currentState.height,
      width: currentState.width,
      depth: currentState.depth,
      color: currentState.color,
      colorName: colorLabel,
      edge: currentState.edge,
      edgeName: edgeLabel,
      front: currentState.front,
      frontName: frontLabel,
      handle: currentState.handle,
      handleName: handleLabel,
      price: dataBreakdown.total,
      breakdown: dataBreakdown.breakdown,
      metrics: dataBreakdown.metrics
    };

    cart.push(cartItem);
    saveCart();
    renderCartItems();
    
    // Open cart drawer automatically with success feedback
    showToast('Mueble agregado a la cotización con éxito.');
    setTimeout(() => {
      cartDrawer.classList.add('open');
      overlay.classList.add('open');
    }, 450);
  });

  // Checkout modal submission
  btnCheckoutModal.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Añade al menos un mueble a la cotización');
      return;
    }
    // Open Dialog
    quoteModal.classList.add('open');
    overlay.classList.add('open');
  });

  btnCloseModal.addEventListener('click', () => {
    quoteModal.classList.remove('open');
    overlay.classList.remove('open');
  });

  // Simulated PDF Downloader
  btnSimulatePdf.addEventListener('click', () => {
    if (!validateForm()) return;
    
    showToast('Generando reporte PDF de cotización...');
    btnSimulatePdf.disabled = true;
    btnSimulatePdf.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Generando`;

    setTimeout(() => {
      downloadSimulatedPDF();
      btnSimulatePdf.disabled = false;
      btnSimulatePdf.innerHTML = `<i class="fa-solid fa-file-pdf"></i> PDF`;
      showToast('¡PDF de cotización descargado con éxito!');
      quoteModal.classList.remove('open');
      overlay.classList.remove('open');
    }, 2000);
  });

  // Enviar por WhatsApp
  btnSubmitWhatsapp.addEventListener('click', () => {
    if (!validateForm()) return;
    
    const wText = buildWhatsAppMessage();
    // WhatsApp URL (can target a generic message list)
    // We target a pre-configured carpintería API link
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(wText)}`;
    window.open(waUrl, '_blank');
    
    showToast('Abriendo WhatsApp...');
    quoteModal.classList.remove('open');
    overlay.classList.remove('open');
  });
}

// --- FORM VALIDATION ---
function validateForm() {
  if (clientName.value.trim() === '') {
    showToast('Por favor, ingresa tu nombre');
    clientName.focus();
    return false;
  }
  if (clientPhone.value.trim() === '') {
    showToast('Por favor, ingresa tu número de WhatsApp');
    clientPhone.focus();
    return false;
  }
  if (clientCity.value.trim() === '') {
    showToast('Por favor, ingresa tu distrito/ciudad');
    clientCity.focus();
    return false;
  }
  return true;
}

// --- TOAST NOTIFIER POPUP ---
let toastTimeout;
function showToast(msg) {
  clearTimeout(toastTimeout);
  toastMessage.textContent = msg;
  toast.classList.add('show');
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// --- CART STATE MANAGEMENT ---
function saveCart() {
  localStorage.setItem('mobiliart_cart', JSON.stringify(cart));
  loadCart();
}

function loadCart() {
  if (cart.length > 0) {
    cartBadge.style.display = 'block';
    cartBadge.textContent = cart.length;
    cartCount.textContent = cart.length;
  } else {
    cartBadge.style.display = 'none';
    cartCount.textContent = '0';
  }
  renderCartItems();
}

// --- RENDER DYNAMIC ITEMS IN SLIDING CART ---
function renderCartItems() {
  cartItemsContainer.innerHTML = '';
  let totalSum = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-folder-open"></i>
        <p>No tienes muebles cotizados aún</p>
      </div>
    `;
    cartTotalVal.textContent = '0.00';
    cartTotalVal.parentElement.parentElement.style.display = 'none'; // hide cart total footer if empty
    btnCheckoutModal.style.display = 'none';
    return;
  }

  cartTotalVal.parentElement.parentElement.style.display = 'flex';
  btnCheckoutModal.style.display = 'flex';

  cart.forEach(item => {
    totalSum += item.price;
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item';
    
    // Check if open open_breakdown toggler is active
    itemCard.innerHTML = `
      <div class="cart-item-header">
        <span class="cart-item-title">${item.typeName} a Medida</span>
        <span class="cart-item-price">S/. ${item.price.toFixed(2)}</span>
      </div>
      <div class="cart-item-specs">
        <span>Dim: <strong>${item.height}x${item.width}x${item.depth} cm</strong></span>
        <span>Melamina: <strong>${item.colorName}</strong></span>
        <span>Cantos: <strong>${item.edgeName}</strong></span>
        ${item.type !== 'estanteria' ? `
          <span>Frente: <strong>${item.frontName}</strong></span>
          <span>Tirador: <strong>${item.handleName}</strong></span>
        ` : ''}
      </div>

      <button class="breakdown-toggle" onclick="toggleItemBreakdown(${item.id})">
        <i class="fa-solid fa-tags"></i> Ver desglose de materiales
      </button>

      <div class="breakdown-list" id="breakdown-${item.id}">
        <div class="breakdown-item">
          <span>Melamina (m² cubicados):</span>
          <span>S/. ${item.breakdown.melamine.toFixed(2)}</span>
        </div>
        <div class="breakdown-item">
          <span>Canteado aplicado (m lineales):</span>
          <span>S/. ${item.breakdown.edge.toFixed(2)}</span>
        </div>
        ${item.type !== 'estanteria' ? `
          <div class="breakdown-item">
            <span>Frentes y maquinado:</span>
            <span>S/. ${item.breakdown.fronts.toFixed(2)}</span>
          </div>
        ` : ''}
        <div class="breakdown-item">
          <span>Herrajes y accesorios:</span>
          <span>S/. ${item.breakdown.hardware.toFixed(2)}</span>
        </div>
        <div class="breakdown-item">
          <span>Mano de obra y armado (22%):</span>
          <span>S/. ${item.breakdown.assembly.toFixed(2)}</span>
        </div>
      </div>

      <div class="cart-item-actions">
        <button class="btn-remove" onclick="removeCartItem(${item.id})">
          <i class="fa-solid fa-trash-can"></i> Quitar
        </button>
      </div>
    `;

    cartItemsContainer.appendChild(itemCard);
  });

  cartTotalVal.textContent = totalSum.toFixed(2);
  document.getElementById('cart-total-val').textContent = totalSum.toFixed(2);
}

// Global scope bindings for inline action clicks inside dynamic cart cards
window.removeCartItem = function(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  showToast('Mueble removido de cotización');
};

window.toggleItemBreakdown = function(id) {
  const breakdownPanel = document.getElementById(`breakdown-${id}`);
  breakdownPanel.classList.toggle('open');
};

// --- WHATSAPP ORDER FORMATTER MESSAGE ---
function buildWhatsAppMessage() {
  let msg = `*MOBILIART - CONFIGURACIÓN DE MUEBLES A MEDIDA*\n`;
  msg += `=====================================\n`;
  msg += `*Cliente:* ${clientName.value.trim()}\n`;
  msg += `*WhatsApp:* ${clientPhone.value.trim()}\n`;
  if (clientEmail.value.trim()) msg += `*Email:* ${clientEmail.value.trim()}\n`;
  msg += `*Lugar de Entrega:* ${clientCity.value.trim()}\n`;
  msg += `=====================================\n\n`;
  msg += `*MUEBLES COTIZADOS:*\n\n`;

  cart.forEach((item, index) => {
    msg += `*${index + 1}. Módulo ${item.typeName}* (S/. ${item.price.toFixed(2)})\n`;
    msg += `   • Medidas: Alto ${item.height} cm | Ancho ${item.width} cm | Fondo ${item.depth} cm\n`;
    msg += `   • Placa: Melamina 18mm - ${item.colorName}\n`;
    msg += `   • Cantos: Borde ${item.edgeName}\n`;
    if (item.type !== 'estanteria') {
      msg += `   • Cara Frontal: Modelo ${item.frontName}\n`;
      msg += `   • Apertura: Tiradores ${item.handleName}\n`;
    }
    msg += `\n`;
  });

  msg += `=====================================\n`;
  const grandTotal = cart.reduce((sum, item) => sum + item.price, 0);
  msg += `*TOTAL ESTIMADO:* *S/. ${grandTotal.toFixed(2)}*\n\n`;
  msg += `Me gustaría coordinar el envío de los planos y continuar con el pedido del taller. ¡Gracias!`;

  return msg;
}

// --- SIMULATED PDF DOWNLOAD FILE GENERATOR ---
function downloadSimulatedPDF() {
  const name = clientName.value.trim();
  const phone = clientPhone.value.trim();
  const email = clientEmail.value.trim() || 'No especificado';
  const city = clientCity.value.trim();
  const grandTotal = cart.reduce((sum, item) => sum + item.price, 0);

  let doc = `---------------------------------------------------------\n`;
  doc += `              MOBILIART - COTIZACION TECNICA\n`;
  doc += `                 http://mobiliart.design\n`;
  doc += `---------------------------------------------------------\n`;
  doc += `FECHA DE EMISION: ${new Date().toLocaleDateString()}\n`;
  doc += `CLIENTE: ${name}\n`;
  doc += `TELEFONO: ${phone}\n`;
  doc += `EMAIL: ${email}\n`;
  doc += `ENTREGA EN: ${city}\n`;
  doc += `---------------------------------------------------------\n\n`;
  doc += `RESUMEN DE MUEBLES COTIZADOS:\n\n`;

  cart.forEach((item, idx) => {
    doc += `${idx + 1}. MODULO ${item.typeName.toUpperCase()} \n`;
    doc += `   Dimensiones: ${item.height} Alto x ${item.width} Ancho x ${item.depth} Fondo (cm)\n`;
    doc += `   Tableros: Melamina 18mm color ${item.colorName}\n`;
    doc += `   Acabados: Borde en ${item.edgeName}\n`;
    if (item.type !== 'estanteria') {
      doc += `   Frente: ${item.frontName} con Tiradores ${item.handleName}\n`;
    }
    doc += `   PRECIO NETO: S/. ${item.price.toFixed(2)}\n`;
    doc += `   ------------------------------------------------------\n`;
    doc += `   * Desglose de materiales:\n`;
    doc += `     - Melamina Placa: S/. ${item.breakdown.melamine.toFixed(2)} (${item.metrics.m2} m2)\n`;
    doc += `     - Canteado y Borde: S/. ${item.breakdown.edge.toFixed(2)} (${item.metrics.edgeMeters} m lineales)\n`;
    if (item.type !== 'estanteria') {
      doc += `     - Puertas y Maquinado: S/. ${item.breakdown.fronts.toFixed(2)}\n`;
    }
    doc += `     - Herrajes/Accesorios: S/. ${item.breakdown.hardware.toFixed(2)}\n`;
    doc += `     - Ensamble y labor taller: S/. ${item.breakdown.assembly.toFixed(2)}\n`;
    doc += `\n`;
  });

  doc += `---------------------------------------------------------\n`;
  doc += `TOTAL ESTIMADO DE COTIZACION: S/. ${grandTotal.toFixed(2)}\n`;
  doc += `---------------------------------------------------------\n\n`;
  doc += `Términos y condiciones:\n`;
  doc += `1. Esta cotización representa una estimación base geométrica.\n`;
  doc += `2. Los precios pueden variar ligeramente en base a tolerancias de desperdicio.\n`;
  doc += `3. La entrega se coordinará tras revisión del plano arquitectónico definitivo.\n\n`;
  doc += `¡Gracias por elegir la carpintería fina MobiliArt!`;

  // Create a blob file and download it
  const blob = new Blob([doc], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Cotizacion_MobiliArt_${name.replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// --- RUN INITIALIZATION ---
window.onload = init;
