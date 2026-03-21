document.addEventListener('DOMContentLoaded', () => {
  const map = document.getElementById('map');
  const tooltip = document.getElementById('tooltip');
  if (!map) return;

  const controls = {
    roadToggle: document.getElementById('toggleRoads'),
    waterToggle: document.getElementById('toggleWaterholes'),
    boundaryToggle: document.getElementById('toggleBoundary'),
    saltBasinToggle: document.getElementById('toggleSaltBasin'),
    axesToggle: document.getElementById('toggleAxes'),
    gridToggle: document.getElementById('toggleGrid'),
    cameraToggle: document.getElementById('toggleCameras'),
    cameraCoverageToggle: document.getElementById('toggleCameraCoverage'),
    rhinoDotsToggle: document.getElementById('toggleRhinoDots'),
    poacherDotsToggle: document.getElementById('togglePoacherDots'),
    heatmapToggle: document.getElementById('toggleHeatmap'),
    legendToggle: document.getElementById('toggleLegend'),
    runBtn: document.getElementById('btnRunSim'),
    playReplayBtn: document.getElementById('btnPlayReplay'),
    monteBtn: document.getElementById('btnRunMonteCarlo'),
    controlUniformBtn: document.getElementById('btnControlUniform'),
    controlEvenBtn: document.getElementById('btnControlEven'),
    monteRuns: document.getElementById('monteRuns'),
    monteStatus: document.getElementById('monteStatus'),
    resultMetrics: document.getElementById('resultMetrics'),
    timelineFill: document.getElementById('timelineFill'),
    budgetInput: document.getElementById('inputBudget'),
    personnelInput: document.getElementById('inputPersonnel'),
    rhinoDensityInput: document.getElementById('inputRhinoDensity'),
    axisX: document.getElementById('axisX'),
    axisY: document.getElementById('axisY'),
    gridOverlay: document.getElementById('gridOverlay'),
    simLayer: document.getElementById('simLayer'),
    statusRow: document.getElementById('statusRow'),
    budgetBreakdown: document.getElementById('budgetBreakdown'),
    cameraRadiusInfo: document.getElementById('cameraRadiusInfo'),
    legendPanel: document.getElementById('legendPanel'),
    cellStatsTitle: document.getElementById('cellStatsTitle'),
    cellStatsGrid: document.getElementById('cellStatsGrid'),
    cellZoomCanvas: document.getElementById('cellZoomCanvas'),
  };

  const config = {
    B_total: 5000000,
    C1: 800,
    C2: 3500,
    Nrangers: 200,
    RhinoDensity: 0.25,
    P_spawn: 5,
    V_rhino: 2,
    V_poachers: 4,
    R1: 25,
    R2: 80,
    alpha: 0.6,
    beta: 0.4,
    cameraWeightRoad: 0.4,
    cameraWeightBoundary: 0.3,
    cameraWeightWaterhole: 0.2,
    cameraWeightWaterholeCount: 0.2,
    showRoads: true,
    showWaterholes: true,
    showBoundary: true,
    showSaltBasin: true,
    showAxes: true,
    showGrid: true,
    showCameras: true,
    showCameraCoverage: false,
    showRhinoDots: true,
    showPoacherDots: true,
    showHeatmap: true,
    showLegend: true,
  };

  const coords = [[-0.5429, 3.384], [9.1748, 3.2935], [8.8852, 3.384], [8.7586, 3.384], [9.5548, 3.1668], [9.6815, 2.9678], [9.8443, 2.6782], [9.8263, 2.5697], [9.8263, 2.5154], [9.41, 2.5154], [9.0662, 2.4973], [9.0481, 2.0087], [9.0662, 1.5382], [9.1386, 1.4296], [9.1386, 1.1582], [9.6091, -0.941], [9.6815, -1.4296], [9.7358, -1.5744], [9.6815, -1.6649], [9.6272, -1.8096], [9.5548, -1.9182], [8.831, -2.8049], [8.7586, -2.8954], [6.7499, -3.8907], [6.0803, -3.5288], [5.5374, -3.5469], [5.1755, -3.5107], [4.8498, -3.4383], [4.6507, -3.4021], [4.2888, -3.384], [3.7821, -3.2935], [3.2754, -3.1126], [3.1306, -3.0583], [2.823, -3.0221], [2.0811, -2.9135], [1.6106, -2.8049], [1.0677, -2.5878], [0.7419, -2.3887], [0.1991, -2.3887], [-0.4162, -2.2982], [-1.2667, -2.1896], [-1.9906, -2.0811], [-2.1354, -2.0087], [-2.2077, -2.0087], [-2.4068, -2.063], [-3.0764, -2.0087], [-3.0764, -1.8096], [-3.764, -2.063], [-3.945, -2.0449], [-4.325, -1.9182], [-4.5602, -1.882], [-4.8317, -1.8639], [-5.2117, -1.9001], [-5.4651, -1.9725], [-5.8089, -2.063], [-6.1346, -2.0992], [-6.967, -2.0811], [-7.528, -2.0811], [-8.5595, -2.1535], [-8.5776, -2.7325], [-8.3786, -2.7144], [-8.1795, -2.7325], [-8.1976, -3.3659], [-8.1976, -3.4383], [-9.0843, -3.4202], [-9.0843, -3.1668], [-8.9938, -3.0583], [-8.9033, -2.9678], [-8.8852, -2.8411], [-8.9576, -2.5154], [-9.0119, -2.3706], [-9.1386, -2.2439], [-9.2472, -2.1896], [-9.41, -2.063], [-9.8263, -0.7962], [-9.772, -0.4343], [-9.5548, -0.2533], [-9.2472, -0.0362], [-8.9395, 0.1991], [-8.6138, 0.4162], [-8.0166, 0.76], [-7.709, 0.9953], [-8.0709, 1.2486], [-8.1071, 1.2848], [-8.3605, 2.2982], [-8.1071, 2.2982], [-7.7633, 2.2982], [-7.148, 2.3163], [-6.2975, 2.4249], [-5.5917, 2.4973], [-4.5241, 2.5516], [-3.7097, 2.5335], [-2.7687, 2.443], [-1.9544, 2.3163], [-1.1582, 2.1534], [-0.8143, 2.0811], [-0.6877, 2.3706], [-0.6877, 2.624], [-0.6153, 2.9678]];
  const worldMinX = -10;
  const worldMaxX = 10;
  const worldMinY = -4;
  const worldMaxY = 4;
  const gridCols = 20;
  const gridRows = 8;
  const cellSize = 1; // world coords units (x direction 20 units over 20 cells, y direction 8 units over 8 cells)

  const pointInPolygon = (point, polygon) => {
    const [x, y] = point;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i][0];
      const yi = polygon[i][1];
      const xj = polygon[j][0];
      const yj = polygon[j][1];
      const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi + Number.EPSILON) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  };

  const pointInRectangle = ([x, y], [x0, y0], [x1, y1]) => x >= Math.min(x0, x1) && x <= Math.max(x0, x1) && y >= Math.min(y0, y1) && y <= Math.max(y0, y1);

  const segmentsIntersectBoxEdges = ([x1, y1], [x2, y2], [x3, y3], [x4, y4]) => {
    const orientation = (p, q, r) => {
      const val = (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
      if (val === 0) return 0;
      return val > 0 ? 1 : 2;
    };
    const onSegment = (p, q, r) => q[0] <= Math.max(p[0], r[0]) && q[0] >= Math.min(p[0], r[0]) && q[1] <= Math.max(p[1], r[1]) && q[1] >= Math.min(p[1], r[1]);
    const p1 = [x1, y1];
    const p2 = [x2, y2];
    const p3 = [x3, y3];
    const p4 = [x4, y4];

    const o1 = orientation(p1, p2, p3);
    const o2 = orientation(p1, p2, p4);
    const o3 = orientation(p3, p4, p1);
    const o4 = orientation(p3, p4, p2);

    if (o1 !== o2 && o3 !== o4) return true;
    if (o1 === 0 && onSegment(p1, p3, p2)) return true;
    if (o2 === 0 && onSegment(p1, p4, p2)) return true;
    if (o3 === 0 && onSegment(p3, p1, p4)) return true;
    if (o4 === 0 && onSegment(p3, p2, p4)) return true;
    return false;
  };

  const polyIntersectsBox = (poly, boxMinX, boxMinY, boxMaxX, boxMaxY) => {
    for (let i = 0; i < poly.length; i += 1) {
      const curr = poly[i];
      const prev = poly[(i - 1 + poly.length) % poly.length];
      if (segmentsIntersectBoxEdges(curr, prev, [boxMinX, boxMinY], [boxMaxX, boxMinY])) return true;
      if (segmentsIntersectBoxEdges(curr, prev, [boxMaxX, boxMinY], [boxMaxX, boxMaxY])) return true;
      if (segmentsIntersectBoxEdges(curr, prev, [boxMaxX, boxMaxY], [boxMinX, boxMaxY])) return true;
      if (segmentsIntersectBoxEdges(curr, prev, [boxMinX, boxMaxY], [boxMinX, boxMinY])) return true;
    }
    return false;
  };

  const intersectsCell = (cellPoly, boundaryPoly) => {
    try {
      const cellMinX = Math.min(...cellPoly.map((p) => p[0]));
      const cellMaxX = Math.max(...cellPoly.map((p) => p[0]));
      const cellMinY = Math.min(...cellPoly.map((p) => p[1]));
      const cellMaxY = Math.max(...cellPoly.map((p) => p[1]));

      const withinCell = boundaryPoly.some((p) => pointInRectangle(p, [cellMinX, cellMinY], [cellMaxX, cellMaxY]));
      if (withinCell) return true;

      const intersectsEdge = polyIntersectsBox(boundaryPoly, cellMinX, cellMinY, cellMaxX, cellMaxY);
      if (intersectsEdge) return true;

      if (cellPoly.some((p) => pointInPolygon(p, boundaryPoly))) return true;

      if (window.martinez && typeof window.martinez.intersection === 'function') {
        const inter = window.martinez.intersection([boundaryPoly], [cellPoly]);
        if (inter && inter.length) {
          return true;
        }
      }

      return false;
    } catch (e) {
      console.warn('intersectsCell fallback on error', e);
      return true; // avoid blocking rendering entirely
    }
  };

  const boundingBox = (polygon) => {
    let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
    polygon.forEach(([x, y]) => {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    });
    return { minX, minY, maxX, maxY };
  };

  const generateSpatialGrid = (parkBoundaryPolygon, cellSize) => {
    const grid_cells = [];
    const { minX, minY, maxX, maxY } = boundingBox(parkBoundaryPolygon);

    // top-to-bottom (start y=maxY going down), left-to-right in x
    let row = 0;
    for (let y = maxY - cellSize; y >= minY; y -= cellSize) {
      let col = 0;
      for (let x = minX; x < maxX; x += cellSize) {
        const cellPoly = [[x, y], [x + cellSize, y], [x + cellSize, y + cellSize], [x, y + cellSize]];
        if (intersectsCell(cellPoly, parkBoundaryPolygon)) {
          grid_cells.push({
            x,
            y,
            row,
            col,
            polygon: cellPoly,
          });
          if (grid_cells.length >= 160) break;
        }
        col += 1;
      }
      row += 1;
      if (grid_cells.length >= 160) break;
    }

    // assign ordered index left to right, top to bottom
    grid_cells.sort((a, b) => (a.row - b.row) || (a.col - b.col));
    grid_cells.forEach((cell, idx) => {
      cell.index = idx + 1;
    });

    return grid_cells;
  };

  const createGridCells = (parkBoundaryPolygon) => {
    const cells = [];
    for (let row = 0; row < gridRows; row += 1) {
      for (let col = 0; col < gridCols; col += 1) {
        const x0 = worldMinX + col * cellSize;
        const x1 = x0 + cellSize;
        const y1 = worldMaxY - row * cellSize;
        const y0 = y1 - cellSize;
        const cellPoly = [[x0, y1], [x1, y1], [x1, y0], [x0, y0]];
        const isInside = intersectsCell(cellPoly, parkBoundaryPolygon);
        cells.push({
          row,
          col,
          index: row * gridCols + col + 1,
          isInside,
          polygon: cellPoly,
          center: [x0 + (cellSize / 2), y0 + (cellSize / 2)],
        });
      }
    }
    return cells;
  };

  const grid_cells = createGridCells(coords);
  const missingCells = grid_cells.filter((c) => !c.isInside);
  console.log('Outside (discarded) cells:', missingCells.map((c) => c.index));
  console.log('Count of outside cells:', missingCells.length);

  let selectedCell = null;

  const formatNum = (v, digits = 4) => {
    if (typeof v !== 'number' || !Number.isFinite(v)) return '--';
    return v.toFixed(digits);
  };

  const drawCellZoom = (cell) => {
    const canvas = controls.cellZoomCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    if (!cell) {
      ctx.fillStyle = '#64748b';
      ctx.font = '12px Arial';
      ctx.fillText('Select a cell to zoom', 52, 122);
      return;
    }

    const pad = 18;
    const innerW = w - (2 * pad);
    const innerH = h - (2 * pad);
    const xMin = worldMinX + cell.col * cellSize;
    const xMax = xMin + cellSize;
    const yMax = worldMaxY - cell.row * cellSize;
    const yMin = yMax - cellSize;

    ctx.fillStyle = (!cell.isInside || cell.isSaltBasin || cell.isSaltPanFull) ? 'rgba(203,213,225,0.7)' : 'rgba(239,246,255,0.8)';
    ctx.fillRect(pad, pad, innerW, innerH);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(pad, pad, innerW, innerH);

    ctx.strokeStyle = 'rgba(15,23,42,0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad + innerW / 2, pad);
    ctx.lineTo(pad + innerW / 2, pad + innerH);
    ctx.moveTo(pad, pad + innerH / 2);
    ctx.lineTo(pad + innerW, pad + innerH / 2);
    ctx.stroke();

    const localToCanvas = (x, y) => {
      const tx = (x - xMin) / Math.max(1e-9, xMax - xMin);
      const ty = (yMax - y) / Math.max(1e-9, yMax - yMin);
      return [pad + tx * innerW, pad + ty * innerH];
    };

    const waterholesInCell = waterholes.filter(([x, y]) => x >= xMin && x <= xMax && y >= yMin && y <= yMax);
    waterholesInCell.forEach(([x, y]) => {
      const [cx, cy] = localToCanvas(x, y);
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    const cameras = Array.isArray(cell.cameraPositions) ? cell.cameraPositions : [];
    cameras.forEach((cam) => {
      const [cx, cy] = localToCanvas(cam.x, cam.y);
      ctx.fillStyle = cam.type === 2 ? '#f97316' : '#2563eb';
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    const drawCountDots = (count, color, yOffset) => {
      const total = Math.min(count, 12);
      if (total <= 0) return;
      for (let i = 0; i < total; i += 1) {
        const angle = (2 * Math.PI * i) / total;
        const r = Math.max(14, (Math.min(innerW, innerH) * 0.22));
        const cx = pad + innerW / 2 + (r * Math.cos(angle));
        const cy = pad + innerH / 2 + yOffset + (r * Math.sin(angle) * 0.25);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cx, cy, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawCountDots(cell.rhinos || 0, '#111827', -14);
    drawCountDots(cell.poachers || 0, '#7e22ce', 14);

    ctx.fillStyle = '#0f172a';
    ctx.font = '11px Arial';
    ctx.fillText(`Cell ${cell.index}`, 8, 12);
  };

  const renderCellInspector = () => {
    if (!controls.cellStatsGrid || !controls.cellStatsTitle) return;
    if (!selectedCell) {
      controls.cellStatsTitle.textContent = 'Cell Stats';
      controls.cellStatsGrid.innerHTML = '<div class="stat-item"><b>Status:</b> Click a cell to inspect.</div>';
      drawCellZoom(null);
      return;
    }

    const c = selectedCell;
    const cameras = Array.isArray(c.cameraPositions) ? c.cameraPositions : [];
    const type1 = cameras.filter((cam) => cam.type !== 2).length;
    const type2 = cameras.filter((cam) => cam.type === 2).length;
    const cameraCoordText = cameras.length
      ? cameras.slice(0, 8).map((cam) => `(${formatNum(cam.x, 2)},${formatNum(cam.y, 2)})`).join(' ')
      : '--';
    const xMin = worldMinX + c.col * cellSize;
    const xMax = xMin + cellSize;
    const yMax = worldMaxY - c.row * cellSize;
    const yMin = yMax - cellSize;

    controls.cellStatsTitle.textContent = `Cell ${c.index} | Row ${c.row}, Col ${c.col}`;
    const stats = [
      ['Inside Park', c.isInside ? 'Yes' : 'No'],
      ['Salt Basin', c.isSaltBasin ? 'Yes' : 'No'],
      ['Salt Pan Full', c.isSaltPanFull ? 'Yes' : 'No'],
      ['x_min', formatNum(xMin, 2)],
      ['x_max', formatNum(xMax, 2)],
      ['y_min', formatNum(yMin, 2)],
      ['y_max', formatNum(yMax, 2)],
      ['R_min_i', formatNum(c.R_min_i, 3)],
      ['R_max_i', formatNum(c.R_max_i, 3)],
      ['B_min_i', formatNum(c.B_min_i, 3)],
      ['B_max_i', formatNum(c.B_max_i, 3)],
      ['W_min_i', formatNum(c.W_min_i, 3)],
      ['W_max_i', formatNum(c.W_max_i, 3)],
      ['H_i', `${c.H_i || 0}`],
      ['Risk_i', formatNum(c.Risk_i, 5)],
      ['Importance_i', formatNum(c.Importance_i, 5)],
      ['Weight_i', formatNum(c.Weight_i, 5)],
      ['W_i_norm', formatNum(c.W_i_norm, 6)],
      ['Budget_i', formatNum(c.Budget_i, 2)],
      ['PS_i', formatNum(c.PS_i, 6)],
      ['camera_fraction_i', formatNum(c.camera_fraction_i, 6)],
      ['Cameras (total)', `${cameras.length}`],
      ['Camera Type1', `${type1}`],
      ['Camera Type2', `${type2}`],
      ['Camera Coords', cameraCoordText],
      ['Rangers', `${c.rangers_i || 0}`],
      ['Rhinos', `${c.rhinos || 0}`],
      ['Poachers', `${c.poachers || 0}`],
      ['Detected', `${c.poachers_detected || 0}`],
      ['P_detect', formatNum(c.P_detect, 5)],
    ];

    controls.cellStatsGrid.innerHTML = stats
      .map(([k, v]) => `<div class="stat-item"><b>${k}:</b> ${v}</div>`)
      .join('');
    drawCellZoom(c);
  };

    const selectCell = (cell) => {
      selectedCell = cell;
      grid_cells.forEach((c) => {
        if (c.element) c.element.classList.toggle('selected', c === cell);
      });
      renderCellInspector();
    };

  // Always render 160 cells so the full rack is shown
  grid_cells.forEach((c) => {
    const cell = document.createElement('div');
    cell.className = 'cell';
    // Keep outside style for cells with no boundary coverage,
    // but force some known-edge cells as inside when requested.
    const alwaysInside = [141, 142, 152];
    const isInside = c.isInside || alwaysInside.includes(c.index);
    cell.classList.toggle('outside', !isInside);
    cell.textContent = ''; // no index; use color gradient for weight
    c.element = cell; // Link DOM for later hover info

    cell.addEventListener('mouseenter', () => {
      const content = cell.dataset.tooltip || cell.title || '';
      if (tooltip) {
        tooltip.textContent = content;
        tooltip.style.display = 'block';
      }
    });

    cell.addEventListener('mousemove', (e) => {
      if (tooltip) {
        tooltip.style.left = `${e.pageX + 12}px`;
        tooltip.style.top = `${e.pageY + 12}px`;
      }
    });

    cell.addEventListener('mouseleave', () => {
      if (tooltip) {
        tooltip.style.display = 'none';
      }
    });

    cell.addEventListener('click', () => {
      selectCell(c);
    });

    map.appendChild(cell);
  });

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 2000 800');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.style.position = 'absolute';
  svg.style.inset = '0';
  svg.style.pointerEvents = 'none';

  const roadElements = [];
  const waterholeElements = [];
  const borderElements = [];
  const saltBasinElements = [];
  const cameraDotsGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  cameraDotsGroup.setAttribute('id', 'camera-dots');
  svg.appendChild(cameraDotsGroup);
  const cameraCoverageGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  cameraCoverageGroup.setAttribute('id', 'camera-coverage');
  svg.appendChild(cameraCoverageGroup);


  const points = coords.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  polygon.setAttribute('points', points);
  polygon.setAttribute('fill', 'none');
  polygon.setAttribute('stroke', 'rgba(255, 0, 0, 0.85)');
  polygon.setAttribute('stroke-width', '4');
  polygon.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(polygon);
  borderElements.push(polygon);

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
  clipPath.setAttribute('id', 'border-clip');
  clipPath.setAttribute('clipPathUnits', 'userSpaceOnUse');

  const borderClipPolygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  borderClipPolygon.setAttribute('points', points);
  clipPath.appendChild(borderClipPolygon);
  defs.appendChild(clipPath);
  svg.appendChild(defs);

  const saltBasinCoords = [[4.5306, 3.384], [5.3762, 3.384], [6.2218, 3.384], [7.0674, 3.384], [7.5507, 3.0736], [7.3668, 2.8322], [7.3093, 2.6597], [7.2058, 2.6022], [7.1713, 2.5677], [7.0564, 2.5332], [6.9069, 2.6252], [6.7919, 2.6712], [6.7574, 2.7057], [6.7459, 2.6367], [6.7115, 2.5677], [6.6655, 2.5218], [6.7689, 2.5447], [6.8264, 2.5677], [6.9299, 2.5332], [6.9989, 2.4413], [6.9299, 2.3493], [6.9184, 2.2803], [6.8954, 2.1769], [6.9299, 2.0504], [6.9299, 1.9354], [6.8839, 1.809], [6.8609, 1.7975], [6.9184, 1.74], [7.0334, 1.786], [7.1483, 2.0504], [7.2748, 2.2688], [7.3898, 2.3723], [7.4242, 2.3723], [7.4817, 2.3493], [7.5852, 2.3608], [7.6657, 2.4183], [7.7921, 2.4183], [7.8611, 2.3608], [7.8726, 2.3148], [7.9761, 2.1998], [8.0796, 2.1079], [8.1025, 2.0504], [8.0566, 1.9929], [7.9761, 1.9929], [7.9531, 1.9814], [7.9301, 1.8664], [7.8266, 1.763], [7.7117, 1.6825], [7.6542, 1.671], [7.6542, 1.5675], [7.4702, 1.4986], [7.3668, 1.6135], [7.2748, 1.5675], [7.2748, 1.4986], [7.3438, 1.4066], [7.5392, 1.4066], [7.5737, 1.3146], [7.5737, 1.1996], [7.6657, 1.0962], [7.7347, 1.1996], [7.8036, 1.3376], [7.9071, 1.4296], [8.0566, 1.4641], [8.16, 1.3261], [8.183, 1.2111], [8.2405, 1.1077], [8.16, 0.9582], [8.0681, 0.8203], [7.9991, 0.8662], [7.9301, 0.9467], [7.8381, 1.0042], [7.7002, 1.0157], [7.6312, 0.9697], [7.5622, 0.8892], [7.4817, 0.9122], [7.4587, 1.0157], [7.3783, 0.9927], [7.3553, 0.9467], [7.2633, 0.9582], [7.1598, 0.9352], [7.0793, 0.9352], [7.0104, 0.9467], [6.8034, 0.8892], [6.7689, 0.7168], [6.7345, 0.6018], [6.677, 0.2224], [6.5735, 0.1764], [6.447, 0.2109], [6.2171, 0.096], [5.9757, 0.2684], [5.8377, 0.2339], [5.7342, 0.2109], [5.5503, 0.2454], [5.4353, 0.2454], [4.9985, 0.027], [4.9295, -0.0535], [4.8375, -0.065], [4.6651, -0.0765], [4.3662, -0.2029], [4.3317, -0.2029], [4.2512, -0.1799], [4.1247, -0.1914], [4.0213, -0.2259], [3.8948, -0.2834], [3.8258, -0.3754], [3.3315, -0.6398], [3.205, -0.5478], [2.9751, -0.5938], [2.9291, -0.4559], [2.8601, -0.4444], [2.7566, -0.5019], [2.7336, -0.5248], [2.9176, -0.7548], [2.9636, -0.8697], [2.9061, -0.9157], [2.7796, -0.9502], [2.6647, -0.9042], [2.5267, -0.9272], [2.3428, -1.0192], [2.2048, -1.1457], [2.1128, -1.2491], [1.8714, -1.3411], [1.7909, -1.3411], [1.7334, -1.2606], [1.676, -1.2146], [1.5265, -1.2261], [1.4805, -1.3296], [1.2276, -1.0767], [1.1931, -0.9617], [1.1241, -0.7088], [1.0666, -0.5363], [0.9517, -0.157], [0.7332, 0.119], [0.6872, 0.5558], [0.6872, 0.9237], [0.7907, 1.1996], [1.0206, 1.4641], [1.4115, 1.8435], [1.8139, 2.1769], [2.0209, 2.2343], [2.1588, 2.2228], [2.3772, 2.3608], [2.5267, 2.5332], [2.6647, 2.4528], [2.6992, 2.2918], [2.5957, 2.1194], [2.3658, 1.9929], [2.1473, 1.9814], [2.1818, 1.7975], [2.3313, 1.7515], [2.5842, 1.9469], [3.0326, 2.3148], [3.4349, 2.6252], [3.6994, 2.8322], [4.2282, 3.1656]];

  const worldCoordinatesToSvgPoints = (poly) => poly.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const orientation = (p, q, r) => {
    const val = (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
    if (val === 0) return 0;
    return val > 0 ? 1 : 2;
  };

  const onSegment = (p, q, r) => {
    if (q[0] <= Math.max(p[0], r[0]) && q[0] >= Math.min(p[0], r[0]) && q[1] <= Math.max(p[1], r[1]) && q[1] >= Math.min(p[1], r[1])) {
      return true;
    }
    return false;
  };

  const segmentsIntersect = (p1, p2, p3, p4) => {
    const o1 = orientation(p1, p2, p3);
    const o2 = orientation(p1, p2, p4);
    const o3 = orientation(p3, p4, p1);
    const o4 = orientation(p3, p4, p2);

    if (o1 !== o2 && o3 !== o4) return true;
    if (o1 === 0 && onSegment(p1, p3, p2)) return true;
    if (o2 === 0 && onSegment(p1, p4, p2)) return true;
    if (o3 === 0 && onSegment(p3, p1, p4)) return true;
    if (o4 === 0 && onSegment(p3, p2, p4)) return true;
    return false;
  };

  const ensureNoSelfIntersection = (coords) => {
    const cleaned = coords.map((p) => [p[0], p[1]]);
    let changed = true;

    while (changed) {
      changed = false;
      const n = cleaned.length;

      for (let i = 0; i < n - 1; i += 1) {
        for (let j = i + 2; j < n - 1; j += 1) {
          if (i === 0 && j === n - 2) continue;
          if (segmentsIntersect(cleaned[i], cleaned[i + 1], cleaned[j], cleaned[j + 1])) {
            console.warn('Self-intersection detected in road coordinates; fixing by removing one point', { i, j });
            cleaned.splice(i + 1, 1);
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
    }

    return cleaned;
  };

  const borderPolygon = [coords];
  const saltPolygon = [saltBasinCoords];
  let clippedSalt = saltPolygon;

  if (window.martinez && typeof window.martinez.intersection === 'function') {
    const result = window.martinez.intersection(borderPolygon, saltPolygon);
    if (result && result.length) {
      // Normalize to array of rings
      if (typeof result[0][0][0] === 'number') {
        clippedSalt = [result];
      } else {
        clippedSalt = result;
      }
    } else {
      clippedSalt = [];
    }
  }

  const drawSaltBasin = (ring) => {
    const basin = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    basin.setAttribute('points', worldCoordinatesToSvgPoints(ring));
    basin.setAttribute('fill', 'none');
    basin.setAttribute('stroke', 'rgba(0, 84, 153, 0.9)');
    basin.setAttribute('stroke-width', '3');
    basin.setAttribute('stroke-linejoin', 'round');
    basin.setAttribute('data-name', 'salt-basin');
    basin.setAttribute('clip-path', 'url(#border-clip)');
    svg.appendChild(basin);
    saltBasinElements.push(basin);
  };

  const markSaltBasinCells = () => {
    grid_cells.forEach((cell) => {
      const centerPoint = cell.center || [worldMinX + ((cell.col + 0.5) * cellSize), worldMaxY - ((cell.row + 0.5) * cellSize)];
      const corners = cell.polygon || [];
      const cornersInside = corners.filter((p) => pointInPolygon(p, saltBasinCoords)).length;
      cell.isSaltPanFull = corners.length > 0 && cornersInside === corners.length;
      // Treat center-in-pan or fully-in-pan cells as salt basin exclusions.
      cell.isSaltBasin = cell.isSaltPanFull || pointInPolygon(centerPoint, saltBasinCoords);
      if (cell.element) {
        cell.element.classList.toggle('outside', (!cell.isInside || cell.isSaltBasin));
        cell.element.classList.toggle('salt-pan-removed', !!cell.isSaltPanFull);
      }
    });
  };

  markSaltBasinCells();

  // Draw intersected basin polygon(s) only; outside parts are clipped by the border.
  clippedSalt.forEach((polygonPiece) => {
    drawSaltBasin(polygonPiece);
  });

  const waterholes = [[-8.8512, -1.867], [-9.3018, -0.9566], [-9.5501, -1.3612], [-9.4489, -1.5359], [-8.9432, -1.0118], [-8.6121, -1.6003], [-7.7017, -1.352], [-6.8373, -1.4808], [-8.8972, -0.3957], [-7.9868, -0.0003], [-8.1615, 0.1377], [-6.8649, -0.083], [-6.2304, -0.0187], [-6.8373, -0.7543], [-5.5959, -0.0095], [-4.8603, -0.2026], [-4.3205, -0.0706], [-3.5124, -0.1755], [-2.9079, -0.0213], [-2.254, -0.231], [-1.6803, -0.0583], [-0.7673, -1.2489], [-0.2183, -0.2866], [0.0654, -0.743], [0.4911, -0.7554], [1.1573, -1.6437], [1.3362, -2.6183], [1.879, -1.582], [1.0586, -0.6628], [0.892, -0.2372], [2.2862, -1.1563], [2.2862, -1.8534], [2.7427, -2.131], [3.2362, -1.7917], [2.5761, -1.0083], [3.1436, -0.7122], [3.6063, -0.5518], [3.7358, -0.6505], [3.7729, -0.4778], [4.3034, -0.6073], [5.1547, -0.6752], [5.2904, -0.5333], [5.2163, -0.0275], [5.8209, -0.1755], [5.8764, -0.3791], [6.7215, 0.0527], [6.8881, -0.0028], [6.8819, 0.7991], [7.1842, 0.4845], [7.6468, 0.4229], [8.3254, 0.6696], [8.5907, 0.9534], [8.2884, 1.0644], [8.4241, 1.1754], [8.2144, 1.2495], [8.1527, 1.3358], [9.004, 1.4284], [8.8497, 1.817], [8.2699, 1.9157], [7.6592, 2.4524], [7.3261, 3.3098]];

  const worldToSvgPoint = ([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return { cx: px, cy: py };
  };

  waterholes.forEach(([x, y]) => {
    const w = worldToSvgPoint([x, y]);
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', `${w.cx}`);
    circle.setAttribute('cy', `${w.cy}`);
    circle.setAttribute('r', '8');
    circle.setAttribute('fill', 'rgba(0, 132, 0, 0.85)');
    circle.setAttribute('stroke', 'white');
    circle.setAttribute('stroke-width', '1.5');
    circle.setAttribute('data-name', 'waterhole');
    waterholeElements.push(circle);
    svg.appendChild(circle);
  });

  const majorRoadCoords = [[-8.9547, -2.6916], [-8.6354, -2.4556], [-8.6631, -2.5458], [-8.7742, -2.636], [-8.6562, -2.3723], [-8.7395, -2.2751], [-8.7881, -2.164], [-8.7117, -2.1432], [-8.684, -2.1016], [-8.6631, -2.0599], [-8.684, -1.9905], [-8.6007, -1.8169], [-8.5035, -1.6504], [-8.441, -1.5601], [-8.3577, -1.5046], [-8.2675, -1.4699], [-8.2328, -1.4352], [-8.1703, -1.3519], [-8.0523, -1.2894], [-7.9273, -1.2894], [-7.844, -1.2824], [-7.6566, -1.1853], [-7.4275, -1.0603], [-7.1707, -0.9145], [-6.9347, -0.7202], [-6.7473, -0.623], [-6.6987, -0.4703], [-6.5946, -0.4425], [-6.5668, -0.4009], [-6.4904, -0.3731], [-6.4696, -0.3384], [-6.4071, -0.3037], [-6.3724, -0.269], [-6.3447, -0.1996], [-6.2683, -0.1857], [-6.1989, -0.0885], [-6.0948, -0.0469], [-5.9559, -0.0469], [-5.7616, -0.0607], [-5.6436, -0.0816], [-5.4909, -0.0954], [-5.2965, -0.144], [-5.0952, -0.1232], [-4.9564, -0.1232], [-4.6856, -0.1302], [-4.3455, -0.1302], [-4.0609, -0.1232], [-3.8804, -0.0885], [-3.7138, -0.0816], [-3.5195, -0.1163], [-3.2904, -0.1163], [-3.0683, -0.1163], [-2.9086, -0.0954], [-2.6795, -0.1093], [-2.4574, -0.1232], [-2.1936, -0.1232], [-1.9229, -0.1579], [-1.68, -0.1787], [-1.6314, -0.1649], [-1.5689, -0.1857], [-1.555, -0.2551], [-1.4995, -0.3662], [-1.4231, -0.4703], [-1.3398, -0.5466], [-1.2773, -0.6299], [-1.201, -0.6577], [-1.1385, -0.6785], [-1.076, -0.6647], [-1.0344, -0.7202], [-0.965, -0.7688], [-0.8747, -0.8451], [-0.7637, -0.9076], [-0.6457, -0.9562], [-0.3541, -1.0326], [-0.0765, -1.0256], [0.1387, -0.9978], [0.2151, -0.9562], [0.2914, -1.0117], [0.34, -0.9978], [0.4789, -0.8868], [0.5275, -0.8243], [0.6455, -0.9493], [0.7912, -1.1089], [0.8676, -1.2269], [0.9509, -1.3588], [0.9856, -1.4143], [1.0272, -1.4143], [1.0758, -1.4005], [1.173, -1.4768], [1.2494, -1.574], [1.2494, -1.5879], [1.3535, -1.5671], [1.5826, -1.4976], [1.7075, -1.4907], [1.8394, -1.4907], [1.9852, -1.4699], [2.1032, -1.3727], [2.3253, -1.22], [2.5683, -1.102], [2.6654, -1.095], [2.7279, -1.1089], [2.7834, -1.1159], [2.9015, -1.0534], [3.0889, -1.0048], [3.1861, -0.9145], [3.3388, -0.7896], [3.3665, -0.7341], [3.4984, -0.7132], [3.6095, -0.7132], [3.7622, -0.7202], [3.8594, -0.6091], [4.0468, -0.5744], [4.1648, -0.5675], [4.2342, -0.5119], [4.3175, -0.3939], [4.4633, -0.3453], [4.7201, -0.2343], [4.9492, -0.144], [4.9909, -0.1163], [5.0394, 0.0156], [5.1366, 0.0364], [5.2616, 0.0364], [5.3865, 0.0364], [5.5254, 0.0226], [5.6919, 0.1128], [5.8447, 0.2169], [5.9627, 0.21], [6.0876, 0.1128], [6.282, 0.085], [6.4416, 0.1961], [6.5249, 0.1683], [6.636, 0.1197], [6.7262, 0.1128], [6.7679, 0.1961], [6.7887, 0.2377], [6.8288, 0.2717], [6.9563, 0.3196], [7.0362, 0.4413], [7.0421, 0.5557], [7.1223, 0.637], [7.3032, 0.7459], [7.4843, 0.8144], [7.5519, 0.7678], [7.6195, 0.7279], [7.7003, 0.715], [7.7806, 0.7694], [7.8136, 0.8638], [7.8134, 0.8907], [7.9073, 0.9317], [7.9615, 0.885], [8.0091, 0.8114], [8.1035, 0.7784], [8.2037, 0.8733], [8.3306, 1.0087], [8.3769, 1.1166], [8.2954, 1.2304], [8.2343, 1.3107], [8.148, 2.1039], [8.1275, 2.1576], [8.0934, 2.2247], [7.6587, 2.8136], [7.6313, 2.8807], [7.5703, 2.9475], [7.5162, 2.9875], [7.0965, 3.3681]];

  const roadLinePoints = majorRoadCoords.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const roadPolyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  roadPolyline.setAttribute('points', roadLinePoints);
  roadPolyline.setAttribute('fill', 'none');
  roadPolyline.setAttribute('stroke', 'yellow');
  roadPolyline.setAttribute('stroke-width', '4');
  roadPolyline.setAttribute('stroke-linecap', 'round');
  roadPolyline.setAttribute('stroke-linejoin', 'round');
  roadPolyline.setAttribute('data-name', 'major-road');
  svg.appendChild(roadPolyline);
  roadElements.push(roadPolyline);

  const minorRoadCoords = [[-8.7836, -2.1731], [-8.8316, -2.1251], [-8.8849, -1.9705], [-8.9809, -2.0132], [-9.0716, -1.9972], [-9.1089, -1.9545], [-9.1515, -1.9065], [-9.1409, -1.8532], [-9.2635, -1.8106], [-9.2582, -1.7626], [-9.2742, -1.7199], [-9.3328, -1.6719], [-9.3541, -1.5973], [-9.3541, -1.4906], [-9.3488, -1.4427], [-9.3701, -1.3893], [-9.4448, -1.3413], [-9.5034, -1.288], [-9.5514, -1.24], [-9.5887, -1.1494], [-9.5834, -1.1067], [-9.5514, -1.0428], [-9.5674, -1.0001], [-9.6047, -0.9201], [-9.5781, -0.8881], [-9.4928, -0.8828], [-9.3755, -0.8721], [-9.2848, -0.8775], [-9.1995, -0.8615], [-9.0822, -0.8615], [-8.9542, -0.8188], [-8.8583, -0.7815], [-8.7836, -0.9041], [-8.7303, -1.0054], [-8.693, -1.0694], [-8.6343, -1.1121], [-8.5704, -1.1814], [-8.5064, -1.3094], [-8.4957, -1.3947], [-8.4797, -1.4693], [-8.4584, -1.496]];

  const minorRoadCoordsClean = ensureNoSelfIntersection(minorRoadCoords);
  const minorRoadPoints = minorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const minorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  minorRoad.setAttribute('points', minorRoadPoints);
  minorRoad.setAttribute('fill', 'none');
  minorRoad.setAttribute('stroke', '#666');
  minorRoad.setAttribute('stroke-width', '2.5');
  minorRoad.setAttribute('stroke-linecap', 'round');
  minorRoad.setAttribute('stroke-linejoin', 'round');
  minorRoad.setAttribute('data-name', 'minor-road');
  svg.appendChild(minorRoad);

  const tinyMinorRoadCoords = [[-8.8425, -0.7791], [-9.0326, -0.4704], [-8.9853, -0.5123], [-8.9754, -0.5827], [-9.0472, -0.3906], [-8.9912, -0.3386], [-8.8933, -0.2298], [-8.8004, -0.0883], [-8.7066, -0.0641], [-8.5332, 0.0029], [-8.4443, 0.0458], [-8.341, 0.0559], [-8.2051, 0.1038], [-8.0077, 0.0864], [-7.7538, 0.0506], [-7.5468, 0.0097], [-7.4103, -0.0222], [-7.091, -0.0153], [-6.7808, -0.0366], [-6.6022, -0.0447], [-6.419, -0.0435], [-6.3626, -0.0478], [-6.3106, -0.0944], [-6.3011, -0.1131], [-6.2681, -0.1223], [-6.2257, -0.1501]];

  const tinyMinorRoadCoordsClean = ensureNoSelfIntersection(tinyMinorRoadCoords);
  const tinyMinorRoadPoints = tinyMinorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const tinyMinorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  tinyMinorRoad.setAttribute('points', tinyMinorRoadPoints);
  tinyMinorRoad.setAttribute('fill', 'none');
  tinyMinorRoad.setAttribute('stroke', '#666');
  tinyMinorRoad.setAttribute('stroke-width', '2');
  tinyMinorRoad.setAttribute('stroke-linecap', 'round');
  tinyMinorRoad.setAttribute('stroke-linejoin', 'round');
  tinyMinorRoad.setAttribute('data-name', 'tiny-minor-road');
  svg.appendChild(tinyMinorRoad);

  const tinyMinorRoad2Coords = [[0.2216, -0.9603], [0.1133, -0.847], [0.1477, -0.8963], [0.1871, -0.9209], [0.0148, -0.7485], [-0.0394, -0.6303], [-0.1034, -0.5614], [-0.0985, -0.522], [-0.1773, -0.389], [-0.197, -0.3447], [-0.0148, -0.3102], [0.0246, -0.3299], [0.1133, -0.3004], [0.2856, -0.2905], [0.4186, -0.261], [0.5762, -0.2364], [0.7879, -0.2462], [0.8717, -0.2561], [0.8913, -0.4038], [0.8667, -0.4974], [0.8126, -0.5614], [0.7682, -0.6353], [0.7141, -0.7042], [0.6402, -0.6993], [0.6008, -0.7436], [0.5614, -0.7929]];

  const tinyMinorRoad2CoordsClean = ensureNoSelfIntersection(tinyMinorRoad2Coords);
  const tinyMinorRoad2Points = tinyMinorRoad2CoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const tinyMinorRoad2 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  tinyMinorRoad2.setAttribute('points', tinyMinorRoad2Points);
  tinyMinorRoad2.setAttribute('fill', 'none');
  tinyMinorRoad2.setAttribute('stroke', '#666');
  tinyMinorRoad2.setAttribute('stroke-width', '2');
  tinyMinorRoad2.setAttribute('stroke-linecap', 'round');
  tinyMinorRoad2.setAttribute('stroke-linejoin', 'round');
  tinyMinorRoad2.setAttribute('data-name', 'tiny-minor-road-2');
  svg.appendChild(tinyMinorRoad2);

  const majorAttachedMinorRoadCoords = [[1.2909, -1.6105], [1.4121, -1.6278], [1.5609, -1.6693], [1.7028, -1.7039], [1.8551, -1.7281], [2.0421, -1.7905], [2.1736, -1.8493], [2.2048, -1.8458], [2.229, -1.7939], [2.3398, -1.8008], [2.3328, -1.7351], [2.3017, -1.697], [2.3432, -1.6485], [2.3605, -1.6139], [2.3605, -1.5343], [2.3571, -1.4235], [2.3951, -1.3578], [2.4401, -1.2332], [2.5509, -1.1605], [2.5647, -1.1224]];

  const majorAttachedMinorRoadCoordsClean = ensureNoSelfIntersection(majorAttachedMinorRoadCoords);
  const majorAttachedMinorRoadPoints = majorAttachedMinorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const majorAttachedMinorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  majorAttachedMinorRoad.setAttribute('points', majorAttachedMinorRoadPoints);
  majorAttachedMinorRoad.setAttribute('fill', 'none');
  majorAttachedMinorRoad.setAttribute('stroke', '#666');
  majorAttachedMinorRoad.setAttribute('stroke-width', '2.5');
  majorAttachedMinorRoad.setAttribute('stroke-linecap', 'round');
  majorAttachedMinorRoad.setAttribute('stroke-linejoin', 'round');
  majorAttachedMinorRoad.setAttribute('data-name', 'major-attached-minor-road');
  svg.appendChild(majorAttachedMinorRoad);

  const minorAttachedMinorRoadCoords = [[1.67, -1.7076], [1.7271, -1.8003], [1.7247, -1.7836], [1.6986, -1.7504], [1.7295, -1.8311], [1.6843, -1.8668], [1.6796, -1.9262], [1.6653, -1.9975], [1.7057, -2.0688], [1.7152, -2.133], [1.7366, -2.2209], [1.7936, -2.266], [1.8126, -2.2708], [1.8507, -2.1947], [1.8507, -2.0997], [1.8483, -2.0189], [1.8792, -1.9333], [1.9338, -1.8977], [1.9671, -1.8811], [1.9932, -1.8929], [1.9932, -1.931], [2.0289, -1.988], [2.0527, -2.0023], [2.0574, -2.0355], [2.0527, -2.0759], [2.0978, -2.0926], [2.1002, -2.1282], [2.1002, -2.1662], [2.1287, -2.171], [2.1548, -2.1139], [2.162, -2.0593], [2.2047, -1.9666], [2.2499, -1.8953]];

  const minorAttachedMinorRoadCoordsClean = ensureNoSelfIntersection(minorAttachedMinorRoadCoords);
  const minorAttachedMinorRoadPoints = minorAttachedMinorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const minorAttachedMinorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  minorAttachedMinorRoad.setAttribute('points', minorAttachedMinorRoadPoints);
  minorAttachedMinorRoad.setAttribute('fill', 'none');
  minorAttachedMinorRoad.setAttribute('stroke', '#666');
  minorAttachedMinorRoad.setAttribute('stroke-width', '2');
  minorAttachedMinorRoad.setAttribute('stroke-linecap', 'round');
  minorAttachedMinorRoad.setAttribute('stroke-linejoin', 'round');
  minorAttachedMinorRoad.setAttribute('data-name', 'minor-attached-minor-road');
  svg.appendChild(minorAttachedMinorRoad);

  const minorAttachedMajorRoadCoords = [[2.2899, -1.8618], [2.5514, -2.0313], [2.4566, -1.9451], [2.3876, -1.9222], [2.6663, -2.0543], [2.7525, -2.0486], [2.8272, -2.0371], [2.8703, -1.9969], [2.9306, -1.9882], [2.9737, -1.9365], [3.0341, -1.9279], [3.0915, -1.8647], [3.1892, -1.8302], [3.172, -1.7814], [3.126, -1.7325], [3.0829, -1.7182], [3.0054, -1.6435], [2.9565, -1.5803], [2.9163, -1.5659], [2.8761, -1.5659], [2.8186, -1.5084], [2.7899, -1.4481], [2.7267, -1.3648], [2.7381, -1.3102], [2.7008, -1.2613], [2.6577, -1.2067], [2.6376, -1.1205]];

  const minorAttachedMajorRoadCoordsClean = ensureNoSelfIntersection(minorAttachedMajorRoadCoords);
  const minorAttachedMajorRoadPoints = minorAttachedMajorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const minorAttachedMajorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  minorAttachedMajorRoad.setAttribute('points', minorAttachedMajorRoadPoints);
  minorAttachedMajorRoad.setAttribute('fill', 'none');
  minorAttachedMajorRoad.setAttribute('stroke', '#666');
  minorAttachedMajorRoad.setAttribute('stroke-width', '2');
  minorAttachedMajorRoad.setAttribute('stroke-linecap', 'round');
  minorAttachedMajorRoad.setAttribute('stroke-linejoin', 'round');
  minorAttachedMajorRoad.setAttribute('data-name', 'minor-attached-major-road');
  svg.appendChild(minorAttachedMajorRoad);

  const majorAttachedMajorRoadCoords = [[3.7172, -0.7631], [3.9734, -0.8612], [3.7772, -0.8666], [3.7445, -0.823], [4.0442, -0.8067], [4.0661, -0.6432], [4.0933, -0.5996]];
  const majorAttachedMajorRoadPoints = majorAttachedMajorRoadCoords.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');
  const majorAttachedMajorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  majorAttachedMajorRoad.setAttribute('points', majorAttachedMajorRoadPoints);
  majorAttachedMajorRoad.setAttribute('fill', 'none');
  majorAttachedMajorRoad.setAttribute('stroke', '#ffa500');
  majorAttachedMajorRoad.setAttribute('stroke-width', '3');
  majorAttachedMajorRoad.setAttribute('stroke-linecap', 'round');
  majorAttachedMajorRoad.setAttribute('stroke-linejoin', 'round');
  majorAttachedMajorRoad.setAttribute('data-name', 'major-attached-major-road');
  svg.appendChild(majorAttachedMajorRoad);

  const detachedMinorRoadCoords = [[4.0353, -0.823], [4.1327, -0.8916], [4.0497, -0.8916], [4.0425, -0.8555], [4.2085, -0.8663], [4.2843, -0.8663], [4.4035, -0.8555], [4.5298, -0.8446], [4.6453, -0.8266], [4.8222, -0.8302], [4.9197, -0.8591], [5.0136, -0.8663], [5.1941, -0.9313], [5.3565, -0.9602], [5.4071, -1.0251], [5.4432, -1.0071], [5.5262, -0.989], [5.5832, -0.9583], [5.6403, -0.9276], [5.7544, -0.8706], [5.8027, -0.853], [5.7967, -0.8172], [5.743, -0.7576], [5.7549, -0.68], [5.7549, -0.5726], [5.7609, -0.4593], [5.7967, -0.3817], [5.7967, -0.3221], [5.7728, -0.2803], [5.6356, -0.346], [5.5998, -0.4175], [5.5939, -0.4832], [5.5581, -0.5428], [5.4984, -0.6263], [5.4447, -0.6144], [5.3732, -0.6323], [5.3075, -0.5905], [5.2598, -0.6025], [5.224, -0.6025], [5.2121, -0.5846], [5.2121, -0.5428], [5.1524, -0.5368], [5.1047, -0.5368], [5.0809, -0.4951], [5.0689, -0.4354], [4.9616, -0.3758], [4.8124, -0.3161], [4.6812, -0.2565]];

  const detachedMinorRoadCoordsClean = ensureNoSelfIntersection(detachedMinorRoadCoords);
  const detachedMinorRoadPoints = detachedMinorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const detachedMinorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  detachedMinorRoad.setAttribute('points', detachedMinorRoadPoints);
  detachedMinorRoad.setAttribute('fill', 'none');
  detachedMinorRoad.setAttribute('stroke', '#666');
  detachedMinorRoad.setAttribute('stroke-width', '2');
  detachedMinorRoad.setAttribute('stroke-linecap', 'round');
  detachedMinorRoad.setAttribute('stroke-linejoin', 'round');
  detachedMinorRoad.setAttribute('data-name', 'detached-minor-road');
  svg.appendChild(detachedMinorRoad);

  const newMinorRoadCoords = [[5.7523, -0.2765], [5.8449, -0.2703], [5.9129, -0.2827], [5.9993, -0.2642], [6.0672, -0.2395], [6.2401, -0.2395], [6.271, -0.2333], [6.3512, -0.2889], [6.4253, -0.2333], [6.2648, -0.1283], [6.2339, -0.1036], [6.2648, -0.0542], [6.2277, -0.0357], [6.2154, 0.0322]];

  const newMinorRoadCoordsClean = ensureNoSelfIntersection(newMinorRoadCoords);
  const newMinorRoadPoints = newMinorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const newMinorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  newMinorRoad.setAttribute('points', newMinorRoadPoints);
  newMinorRoad.setAttribute('fill', 'none');
  newMinorRoad.setAttribute('stroke', '#666');
  newMinorRoad.setAttribute('stroke-width', '2');
  newMinorRoad.setAttribute('stroke-linecap', 'round');
  newMinorRoad.setAttribute('stroke-linejoin', 'round');
  newMinorRoad.setAttribute('data-name', 'new-minor-road');
  svg.appendChild(newMinorRoad);

  const newestMinorRoadCoords = [[5.8063, -0.8323], [5.9773, -0.7868], [5.9773, -0.8437], [5.9089, -0.8209], [6.0285, -0.7868], [6.0513, -0.7526], [6.0513, -0.7013], [6.0627, -0.6728], [6.1311, -0.6101], [6.2963, -0.5987], [6.3419, -0.6329], [6.4217, -0.6329], [6.4844, -0.65], [6.5471, -0.6728], [6.5812, -0.6842], [6.6211, -0.7241], [6.6439, -0.7184], [6.6439, -0.6842], [6.6097, -0.6329], [6.6097, -0.5873], [6.604, -0.5531], [6.5926, -0.536], [6.5585, -0.5076], [6.5414, -0.4905], [6.5414, -0.4278], [6.5414, -0.3594], [6.5755, -0.3138], [6.6154, -0.2569], [6.7237, -0.2455], [6.7522, -0.2284], [6.6838, -0.1543], [6.6667, -0.0859], [6.6439, -0.0745], [6.6439, 0.028], [6.6496, 0.1135]];

  const newestMinorRoadCoordsClean = ensureNoSelfIntersection(newestMinorRoadCoords);
  const newestMinorRoadPoints = newestMinorRoadCoordsClean.map(([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return `${px},${py}`;
  }).join(' ');

  const newestMinorRoad = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  newestMinorRoad.setAttribute('points', newestMinorRoadPoints);
  newestMinorRoad.setAttribute('fill', 'none');
  newestMinorRoad.setAttribute('stroke', '#666');
  newestMinorRoad.setAttribute('stroke-width', '2');
  newestMinorRoad.setAttribute('stroke-linecap', 'round');
  newestMinorRoad.setAttribute('stroke-linejoin', 'round');
  newestMinorRoad.setAttribute('data-name', 'newest-minor-road');
  svg.appendChild(newestMinorRoad);

  roadElements.push(...Array.from(svg.querySelectorAll('polyline')));

  // Algorithm 2: compute distances for each cell
  const road_lines = [
    majorRoadCoords,
    minorRoadCoords,
    tinyMinorRoadCoords,
    tinyMinorRoad2Coords,
    majorAttachedMinorRoadCoords,
    minorAttachedMinorRoadCoords,
    minorAttachedMajorRoadCoords,
    majorAttachedMajorRoadCoords,
    detachedMinorRoadCoords,
    newMinorRoadCoords,
    newestMinorRoadCoords,
  ];

  const pointDist = ([x1, y1], [x2, y2]) => Math.hypot(x1 - x2, y1 - y2);

  const pointSegmentDist = (p, a, b) => {
    const [x, y] = p;
    const [x1, y1] = a;
    const [x2, y2] = b;
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx === 0 && dy === 0) return pointDist(p, a);
    const t = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy);
    if (t <= 0) return pointDist(p, a);
    if (t >= 1) return pointDist(p, b);
    const px = x1 + t * dx;
    const py = y1 + t * dy;
    return Math.hypot(x - px, y - py);
  };

  const pointPolylineDist = (p, line) => {
    let minD = Infinity;
    for (let i = 0; i < line.length - 1; i += 1) {
      minD = Math.min(minD, pointSegmentDist(p, line[i], line[i + 1]));
    }
    if (line.length > 2) {
      minD = Math.min(minD, pointSegmentDist(p, line[line.length - 1], line[0]));
    }
    return minD;
  };

  const pointToRoadDist = (p) => {
    let minD = Infinity;
    road_lines.forEach((road) => {
      minD = Math.min(minD, pointPolylineDist(p, road));
    });
    return minD;
  };

  const pointToBoundaryDist = (p) => pointPolylineDist(p, coords);

  const pointToWaterholeDist = (p) => {
    let minD = Infinity;
    waterholes.forEach((wh) => {
      minD = Math.min(minD, pointDist(p, wh));
    });
    return minD;
  };

  const cellToPointSamples = (cell, steps = 4) => {
    const pts = [];
    const x0 = worldMinX + cell.col * cellSize;
    const x1 = x0 + cellSize;
    const y1 = worldMaxY - cell.row * cellSize;
    const y0 = y1 - cellSize;
    for (let i = 0; i < steps; i += 1) {
      for (let j = 0; j < steps; j += 1) {
        const x = x0 + (i / (steps - 1)) * (x1 - x0);
        const y = y0 + (j / (steps - 1)) * (y1 - y0);
        pts.push([x, y]);
      }
    }
    return pts;
  };

  const pointInRect = ([x, y], [x0, y0], [x1, y1]) => x >= Math.min(x0, x1) && x <= Math.max(x0, x1) && y >= Math.min(y0, y1) && y <= Math.max(y0, y1);

  grid_cells.forEach((cell) => {
    const samples = cellToPointSamples(cell, 5);
    let R_min_i = Infinity; let R_max_i = 0;
    let B_min_i = Infinity; let B_max_i = 0;
    let W_min_i = Infinity; let W_max_i = 0;

    samples.forEach((p) => {
      const rd = pointToRoadDist(p);
      const bd = pointToBoundaryDist(p);
      const wd = pointToWaterholeDist(p);
      R_min_i = Math.min(R_min_i, rd);
      R_max_i = Math.max(R_max_i, rd);
      B_min_i = Math.min(B_min_i, bd);
      B_max_i = Math.max(B_max_i, bd);
      W_min_i = Math.min(W_min_i, wd);
      W_max_i = Math.max(W_max_i, wd);
    });

    const cellRectMin = [worldMinX + cell.col * cellSize, worldMaxY - (cell.row + 1) * cellSize];
    const cellRectMax = [worldMinX + (cell.col + 1) * cellSize, worldMaxY - cell.row * cellSize];
    const H_i = waterholes.filter((wh) => pointInRect(wh, cellRectMin, cellRectMax)).length;

    const Risk_i = 1 / (R_min_i + 1) + 1 / (R_max_i + 1) + 1 / (B_min_i + 1) + 1 / (B_max_i + 1);
    const Importance_i = H_i + 1 / (W_min_i + 1) + 1 / (W_max_i + 1);
    const Weight_i = config.alpha * Risk_i + config.beta * Importance_i;

    Object.assign(cell, { R_min_i, R_max_i, B_min_i, B_max_i, W_min_i, W_max_i, H_i, Risk_i, Importance_i, Weight_i });

    if (cell.element) {
      const tooltipText = `Cell ${cell.index}\n` +
        `Risk=${Risk_i.toFixed(4)}, Importance=${Importance_i.toFixed(4)}, Weight=${Weight_i.toFixed(4)}`;
      cell.element.title = tooltipText;
      cell.element.dataset.tooltip = tooltipText;
    }
  });

  const B_total = config.B_total;
  const insideCells = grid_cells.filter((c) => c.isInside && !c.isSaltBasin && !c.isSaltPanFull);
  const sum_weights = insideCells.reduce((sum, c) => {
    const w = typeof c.Weight_i === 'number' ? c.Weight_i : 0;
    return sum + w;
  }, 0);

  grid_cells.forEach((c) => {
    const Weight_i = typeof c.Weight_i === 'number' ? c.Weight_i : 0;
    let wVal = Weight_i;
    if (!c.isInside || c.isSaltBasin) wVal = 0;
    c.Weight_i = wVal;
    c.W_i_norm = sum_weights > 0 ? wVal / sum_weights : 0;
    c.Budget_i = c.W_i_norm * B_total;

    // Algorithm 8: Camera placement score (weights from report)
    const gamma1 = config.cameraWeightRoad;
    const gamma2 = config.cameraWeightBoundary;
    const gamma3 = config.cameraWeightWaterhole;
    const gamma4 = config.cameraWeightWaterholeCount;

    c.PS_i =
      gamma1 * 1 / (c.R_min_i + 1) +
      gamma2 * 1 / (c.B_min_i + 1) +
      gamma3 * 1 / (c.W_min_i + 1) +
      gamma4 * c.H_i;

    if (!c.isInside || c.isSaltBasin) {
      c.PS_i = 0;
      c.Budget_i = 0;
    }

    if (c.element) {
      const tooltipText = `Cell ${c.index}\n` +
        `Risk=${c.Risk_i.toFixed(4)}, Importance=${c.Importance_i.toFixed(4)}, Weight=${c.Weight_i.toFixed(4)}`;
      c.element.dataset.tooltip = tooltipText;
      c.element.title = tooltipText;
    }
  });

  console.log('sum_weights:', sum_weights);
  console.log('B_total:', B_total);

  // Algorithm 9: Determine camera allocation fraction
  const sum_PS = insideCells.reduce((sum, c) => sum + (typeof c.PS_i === 'number' ? c.PS_i : 0), 0);

  grid_cells.forEach((c) => {
    c.camera_fraction_i = sum_PS > 0 ? (c.PS_i / sum_PS) : 0;
    c.cameraType_i = 0;
    c.cameraCount_i = 0;
    c.cameraPositions = [];
    c.has_camera = false;
    if (c.element) {
      const tooltipText = `Cell ${c.index}\n` +
        `Risk=${c.Risk_i.toFixed(4)}, Importance=${c.Importance_i.toFixed(4)}, Weight=${c.Weight_i.toFixed(4)}`;
      c.element.dataset.tooltip = tooltipText;
      c.element.title = tooltipText;
    }
  });

  console.log('sum_PS:', sum_PS);

  const updateBudgetsFromConfig = () => {
    insideCells.forEach((c) => {
      c.Budget_i = (c.W_i_norm || 0) * config.B_total;
    });
    grid_cells.forEach((c) => {
      if (!c.isInside || c.isSaltBasin) c.Budget_i = 0;
    });
  };

  // Camera assignment: at most one camera per cell; prefer type 2 on top-priority cells if budget allows.
  const sortedByPS = [...insideCells].sort((a, b) => (b.PS_i || 0) - (a.PS_i || 0));
  const highPriorityCutoff = Math.ceil(sortedByPS.length * 0.35);
  sortedByPS.forEach((cell, idx) => {
    if ((cell.Budget_i || 0) >= config.C2 && idx < highPriorityCutoff) {
      cell.cameraType_i = 2;
      cell.has_camera = true;
    } else if ((cell.Budget_i || 0) >= config.C1) {
      cell.cameraType_i = 1;
      cell.has_camera = true;
    }
  });

  // Algorithm 11: Allocate rangers proportionally by normalized weight (with integer rounding)
  const Nrangers = config.Nrangers;

  // floor allocation based on proportion, then distribute remainder by highest fractional part
  const rangerAllocations = grid_cells.map((cell) => {
    const desired = (cell.W_i_norm || 0) * Nrangers;
    const base = Math.floor(desired);
    return { cell, desired, base, fraction: desired - base };
  });

  let totalAllocated = rangerAllocations.reduce((sum, a) => sum + a.base, 0);
  let remainingRangers = Math.max(0, Nrangers - totalAllocated);

  rangerAllocations
    .sort((a, b) => b.fraction - a.fraction)
    .forEach((alloc) => {
      alloc.cell.rangers_i = alloc.base;
      if (remainingRangers > 0 && alloc.cell.isInside) {
        alloc.cell.rangers_i += 1;
        remainingRangers -= 1;
      }
    });

  // If still remain, assign extras to highest-weight cells in park
  if (remainingRangers > 0) {
    rangerAllocations
      .sort((a, b) => (b.cell.Weight_i || 0) - (a.cell.Weight_i || 0))
      .forEach((alloc) => {
        if (remainingRangers <= 0) return;
        if (alloc.cell.isInside) {
          alloc.cell.rangers_i += 1;
          remainingRangers -= 1;
        }
      });
  }

  grid_cells.forEach((cell) => {
    if (cell.element) {
      const current = cell.element.dataset.tooltip || cell.element.title || '';
      const r = typeof cell.rangers_i === 'number' ? cell.rangers_i : 0;
      const updated = current + `\nRangers=${r}`;
      cell.element.dataset.tooltip = updated;
      cell.element.title = updated;
    }
  });

  console.log('Nrangers:', Nrangers);
  console.log('rangers_remaining:', remainingRangers);

  // Algorithm 12: Rhino Initialization
  const RhinoDensity = config.RhinoDensity; // rhinos per area unit (tune as needed)

  // compute park area from boundary (shoelace formula)
  const park_area = Math.abs(coords.reduce((acc, p, i) => {
    const q = coords[(i + 1) % coords.length];
    return acc + (p[0] * q[1] - q[0] * p[1]);
  }, 0) / 2);

  const getTotalRhinos = () => Math.max(0, Math.round(config.RhinoDensity * park_area));

  const rhino_score = grid_cells.map((c) => {
    const base = (c.isInside && !c.isSaltBasin)
      ? (1 / (c.W_min_i + 1) + 1 / (c.W_max_i + 1) + c.H_i)
      : 0;
    return { cell: c, score: base > 0 ? base : 0 };
  });

  const total_score = rhino_score.reduce((sum, x) => sum + x.score, 0);

  // initialize counts
  grid_cells.forEach((c) => { c.rhinos = 0; });

  // weighted random allocation of each rhino
  if (total_score > 0) {
    for (let k = 0; k < getTotalRhinos(); k += 1) {
      let r = total_score * Math.random();
      for (let i = 0; i < rhino_score.length; i += 1) {
        const entry = rhino_score[i];
        r -= entry.score;
        if (r <= 0 || i === rhino_score.length - 1) {
          entry.cell.rhinos += 1;
          break;
        }
      }
    }
  }

  grid_cells.forEach((cell) => {
    if (cell.element) {
      // keep fixed tooltip content (risk/importance/weight only, no dynamic values)
      const tooltipText = `Cell ${cell.index}\n` +
        `Risk=${cell.Risk_i.toFixed(4)}, Importance=${cell.Importance_i.toFixed(4)}, Weight=${cell.Weight_i.toFixed(4)}`;
      cell.element.dataset.tooltip = tooltipText;
      cell.element.title = tooltipText;
    }
  });

  console.log('RhinoDensity:', RhinoDensity);
  console.log('park_area:', park_area);
  console.log('total_rhinos:', getTotalRhinos());

  // Algorithm 13: Poacher spawn
  const P_spawn = config.P_spawn; // poachers per simulation cycle
  grid_cells.forEach((c) => { c.poachers = 0; });

  const poacher_score = grid_cells.map((c) => {
    const score = (c.isInside && !c.isSaltBasin)
      ? (1 / (c.R_min_i + 1) + 1 / (c.R_max_i + 1) + 1 / (c.B_min_i + 1) + 1 / (c.B_max_i + 1))
      : 0;
    return { cell: c, score: score > 0 ? score : 0 };
  });

  const total_poacher_score = poacher_score.reduce((sum, entry) => sum + entry.score, 0);

  if (total_poacher_score > 0) {
    for (let n = 0; n < P_spawn; n += 1) {
      let randomPoint = total_poacher_score * Math.random();
      for (let i = 0; i < poacher_score.length; i += 1) {
        randomPoint -= poacher_score[i].score;
        if (randomPoint <= 0 || i === poacher_score.length - 1) {
          poacher_score[i].cell.poachers += 1;
          break;
        }
      }
    }
  }

  grid_cells.forEach((cell) => {
    if (cell.element) {
      const tooltipText = `Cell ${cell.index}\n` +
        `Risk=${cell.Risk_i.toFixed(4)}, Importance=${cell.Importance_i.toFixed(4)}, Weight=${cell.Weight_i.toFixed(4)}`;
      cell.element.dataset.tooltip = tooltipText;
      cell.element.title = tooltipText;
    }
  });

  console.log('P_spawn:', P_spawn);
  console.log('total_poacher_score:', total_poacher_score);

  // Algorithm 14: Rhino movement (timestep)
  const V_rhino = Math.max(1, Math.round(config.V_rhino)); // maximum cell movement per step

  const getCellByRowCol = (r, c) => grid_cells.find((cell) => cell.row === r && cell.col === c);
  const isValidHabitatCell = (cell) => !!(cell && cell.isInside && !cell.isSaltBasin && !cell.isSaltPanFull);

  const movementScore = (cell) => {
    return (1 / (cell.W_min_i + 1) + 1 / (cell.W_max_i + 1) + cell.H_i)
      - (1 / (cell.B_min_i + 1) + 1 / (cell.B_max_i + 1));
  };

  const moveRhinos = (steps = 1) => {
    for (let step = 0; step < steps; step += 1) {
      const newRhinoCounts = grid_cells.map((cell) => ({ cell, count: 0 }));

      grid_cells.forEach((cell) => {
        let rhinosHere = cell.rhinos || 0;

        while (rhinosHere > 0) {
          const candidates = [];
          const maxDist = Math.max(1, Math.floor(V_rhino));
          for (let dr = -maxDist; dr <= maxDist; dr += 1) {
            for (let dc = -maxDist; dc <= maxDist; dc += 1) {
              if (dr === 0 && dc === 0) continue;
              const nr = cell.row + dr;
              const nc = cell.col + dc;
              if (nr < 0 || nr >= gridRows || nc < 0 || nc >= gridCols) continue;
              const nCell = getCellByRowCol(nr, nc);
              if (!isValidHabitatCell(nCell)) continue;
              const score = movementScore(nCell);
              if (score > 0) candidates.push({ cell: nCell, score });
            }
          }

          let destination = isValidHabitatCell(cell) ? cell : null;
          if (candidates.length > 0) {
            const totalScore = candidates.reduce((s, x) => s + x.score, 0);
            let r = Math.random() * totalScore;
            for (const cand of candidates) {
              r -= cand.score;
              if (r <= 0) {
                destination = cand.cell;
                break;
              }
            }
          }

          if (!destination) {
            const fallback = insideCells.find((c) => isValidHabitatCell(c));
            destination = fallback || cell;
          }

          const entry = newRhinoCounts.find((item) => item.cell === destination);
          if (entry) entry.count += 1;
          rhinosHere -= 1;
        }
      });

      // apply new counts
      newRhinoCounts.forEach((item) => { item.cell.rhinos = item.count; });
      grid_cells.forEach((cell) => {
        if (cell.element) {
          const current = cell.element.dataset.tooltip || cell.element.title || '';
          const updated = current.replace(/\nRhinos=[0-9]+/, '') + `\nRhinos=${cell.rhinos}`;
          cell.element.dataset.tooltip = updated;
          cell.element.title = updated;
        }
      });
    }
    renderCellInspector();
  };

  // expose for manual timestep calls
  window.stepRhinos = (steps = 1) => moveRhinos(steps);

  // Algorithm 15: Poacher movement with A* to nearest rhino
  const V_poachers = Math.max(1, Math.round(config.V_poachers)); // cells per timestep

  const getNeighborCells = (cell) => {
    const neighbors = [];
    const deltas = [
      [-1, 0], [1, 0], [0, -1], [0, 1],
      [-1, -1], [-1, 1], [1, -1], [1, 1],
    ];
    deltas.forEach(([dr, dc]) => {
      const nr = cell.row + dr;
      const nc = cell.col + dc;
      const neighbor = getCellByRowCol(nr, nc);
      if (neighbor && neighbor.isInside && !neighbor.isSaltBasin) neighbors.push(neighbor);
    });
    return neighbors;
  };

  const heuristic = (cellA, cellB) => Math.abs(cellA.row - cellB.row) + Math.abs(cellA.col - cellB.col);

  const aStarPath = (start, goal) => {
    const openSet = [start];
    const cameFrom = new Map();
    const gScore = new Map([[start.index, 0]]);
    const fScore = new Map([[start.index, heuristic(start, goal)]]);

    while (openSet.length > 0) {
      openSet.sort((a, b) => (fScore.get(a.index) || Infinity) - (fScore.get(b.index) || Infinity));
      const current = openSet.shift();
      if (current === goal) {
        const path = [];
        let curr = current;
        while (curr) {
          path.unshift(curr);
          curr = cameFrom.get(curr.index);
        }
        return path;
      }

      getNeighborCells(current).forEach((neighbor) => {
        const tentativeG = (gScore.get(current.index) || Infinity) + 1;
        if (tentativeG < (gScore.get(neighbor.index) || Infinity)) {
          cameFrom.set(neighbor.index, current);
          gScore.set(neighbor.index, tentativeG);
          fScore.set(neighbor.index, tentativeG + heuristic(neighbor, goal));
          if (!openSet.includes(neighbor)) openSet.push(neighbor);
        }
      });
    }
    return [];
  };

  const findNearestRhino = (start) => {
    const rhinoCells = grid_cells.filter((c) => c.isInside && !c.isSaltBasin && (c.rhinos || 0) > 0);
    if (rhinoCells.length === 0) return null;
    let best = null;
    let bestDist = Infinity;
    rhinoCells.forEach((rc) => {
      const dist = heuristic(start, rc);
      if (dist < bestDist) {
        bestDist = dist;
        best = rc;
      }
    });
    return best;
  };

  const movePoachers = (steps = 1) => {
    let rhinosPoached = 0;

    for (let tick = 0; tick < steps; tick += 1) {
      const newPoacherCounts = grid_cells.map((cell) => ({ cell, count: 0 }));

      grid_cells.forEach((cell) => {
        let poachersHere = cell.poachers || 0;
        while (poachersHere > 0) {
          const targetRhino = findNearestRhino(cell);
          if (!targetRhino) {
            const entry = newPoacherCounts.find((item) => item.cell === cell);
            if (entry) entry.count += poachersHere;
            break;
          }

          const path = aStarPath(cell, targetRhino);
          let destination = cell;
          if (path.length > 1) {
            const stepsToMove = Math.min(V_poachers, path.length - 1);
            destination = path[stepsToMove];
          }

          const entry = newPoacherCounts.find((item) => item.cell === destination);
          if (entry) entry.count += 1;

          // Poacher action: if entering rhino cell, poach one rhino (max availability)
          if (destination.rhinos && destination.rhinos > 0) {
            destination.rhinos -= 1;
            rhinosPoached += 1;
            if (destination.rhinos < 0) destination.rhinos = 0;
          }

          poachersHere -= 1;
        }
      });

      newPoacherCounts.forEach((item) => { item.cell.poachers = item.count; });
      grid_cells.forEach((cell) => {
        if (cell.element) {
          const current = cell.element.dataset.tooltip || cell.element.title || '';
          const updated = current.replace(/\nPoachers=[0-9]+/, '') + `\nPoachers=${cell.poachers}`;
          cell.element.dataset.tooltip = updated;
          cell.element.title = updated;
        }
      });
    }
    renderCellInspector();

    return rhinosPoached;
  };

  window.stepPoachers = (steps = 1) => movePoachers(steps);

  // Algorithm 16: Camera detection
  const R1 = config.R1; // near camera radius
  const R2 = config.R2; // far camera radius

  const cellCenter = (cell) => {
    const x0 = worldMinX + cell.col * cellSize;
    const y1 = worldMaxY - cell.row * cellSize;
    return { x: x0 + cellSize / 2, y: y1 - cellSize / 2 };
  };

  const euclideanDist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  const detectPoachers = () => {
    const safeNormalizedPS = sum_PS > 0
      ? (cell) => (cell.has_camera ? (cell.PS_i / sum_PS) : 0)
      : () => 0;

    grid_cells.forEach((cell) => {
      const poachersHere = cell.poachers || 0;
      let detectedCount = 0;
      if (poachersHere > 0) {
        // Report formula: Pdetect = 1 - (1 - PSi_norm) * (1 - Wi_norm)
        const psiNorm = safeNormalizedPS(cell);
        const pDetect = 1 - ((1 - psiNorm) * (1 - (cell.W_i_norm || 0)));
        cell.P_detect = Math.max(0, Math.min(1, pDetect));
        for (let i = 0; i < poachersHere; i += 1) {
          if (Math.random() < cell.P_detect) {
            detectedCount += 1;
          }
        }
      }
      cell.poachers_detected = detectedCount;

      if (cell.element) {
        const current = cell.element.dataset.tooltip || cell.element.title || '';
        const updated = current.replace(/\nDetected=[0-9]+/, '') + `\nDetected=${detectedCount}`;
        cell.element.dataset.tooltip = updated;
        cell.element.title = updated;
      }
    });

    const DetectedPoachers = grid_cells.reduce((sum, c) => sum + (c.poachers_detected || 0), 0);
    const TotalPoachers = grid_cells.reduce((sum, c) => sum + (c.poachers || 0), 0);
    const PI = TotalPoachers > 0 ? (DetectedPoachers / TotalPoachers) : 0;
    const totalCost = insideCells.reduce((sum, c) => {
      return sum + getCellCameraCost(c);
    }, 0);
    const Efficiency = totalCost > 0 ? (PI / totalCost) : 0;

    console.log('Camera detection done', { DetectedPoachers, TotalPoachers, PI, Efficiency, totalCost });
    console.log('Protection Index (PI):', PI.toFixed(4));
    console.log('Efficiency:', Efficiency.toExponential(6));
    renderCellInspector();
    return { DetectedPoachers, TotalPoachers, PI, Efficiency, totalCost };
  };

  window.detectPoachers = detectPoachers;

  const resetSimulation = () => {
    grid_cells.forEach((cell) => {
      cell.rhinos = 0;
      cell.poachers = 0;
      cell.poachers_detected = 0;
      cell.rangers_i = 0;
      cell.camera_fraction_i = 0;
      if (cell.element) {
        // keep tooltip base data; don't delete existing text in case of debugging
        const current = cell.element.dataset.tooltip || cell.element.title || '';
        const updated = current.replace(/\nRhinos=[0-9]+/, '')
          .replace(/\nPoachers=[0-9]+/, '')
          .replace(/\nDetected=[0-9]+/, '')
          .replace(/\nRangers=[0-9]+/, '');
        cell.element.dataset.tooltip = updated;
        cell.element.title = updated;
      }
    });
  };

  const initRangers = () => {
    const alloc = insideCells.map((cell) => {
      const desired = (cell.W_i_norm || 0) * config.Nrangers;
      const base = Math.floor(desired);
      return { cell, base, fraction: desired - base };
    });
    insideCells.forEach((c) => { c.rangers_i = 0; });

    let allocated = 0;
    alloc.forEach((a) => {
      a.cell.rangers_i = a.base;
      allocated += a.base;
    });

    let remaining = Math.max(0, config.Nrangers - allocated);
    alloc.sort((a, b) => b.fraction - a.fraction).forEach((a) => {
      if (remaining > 0) {
        a.cell.rangers_i += 1;
        remaining -= 1;
      }
    });
  };

  const initRhinos = () => {
    grid_cells.forEach((c) => { c.rhinos = 0; });
    if (total_score <= 0) return;
    const totalRhinosNow = getTotalRhinos();
    for (let k = 0; k < totalRhinosNow; k += 1) {
      let r = total_score * Math.random();
      for (let i = 0; i < rhino_score.length; i += 1) {
        const entry = rhino_score[i];
        r -= entry.score;
        if (r <= 0 || i === rhino_score.length - 1) {
          entry.cell.rhinos += 1;
          break;
        }
      }
    }
  };

  const applyInputsToConfig = () => {
    const budgetVal = controls.budgetInput ? Number(controls.budgetInput.value) : config.B_total;
    const personnelVal = controls.personnelInput ? Number(controls.personnelInput.value) : config.Nrangers;
    const rhinoDensityVal = controls.rhinoDensityInput ? Number(controls.rhinoDensityInput.value) : config.RhinoDensity;

    if (Number.isFinite(budgetVal) && budgetVal >= 0) config.B_total = budgetVal;
    if (Number.isFinite(personnelVal) && personnelVal >= 0) config.Nrangers = Math.round(personnelVal);
    if (Number.isFinite(rhinoDensityVal) && rhinoDensityVal >= 0) config.RhinoDensity = rhinoDensityVal;

    updateBudgetsFromConfig();
    updateBudgetBreakdown();
    updateCameraRadiusInfo();
  };

  const initPoachers = () => {
    grid_cells.forEach((c) => { c.poachers = 0; });
    if (total_poacher_score <= 0) return;
    for (let n = 0; n < P_spawn; n += 1) {
      let randomPoint = total_poacher_score * Math.random();
      for (let i = 0; i < poacher_score.length; i += 1) {
        randomPoint -= poacher_score[i].score;
        if (randomPoint <= 0 || i === poacher_score.length - 1) {
          poacher_score[i].cell.poachers += 1;
          break;
        }
      }
    }
  };

  const initRhinosUniform = () => {
    grid_cells.forEach((c) => { c.rhinos = 0; });
    const targets = insideCells.filter((c) => c.isInside && !c.isSaltBasin);
    if (!targets.length) return;
    let remaining = getTotalRhinos();
    let i = 0;
    while (remaining > 0) {
      targets[i % targets.length].rhinos += 1;
      remaining -= 1;
      i += 1;
    }
  };

  const initPoachersUniform = () => {
    grid_cells.forEach((c) => { c.poachers = 0; });
    const targets = insideCells.filter((c) => c.isInside && !c.isSaltBasin);
    if (!targets.length) return;
    let remaining = Math.max(0, Math.round(config.P_spawn));
    let i = 0;
    while (remaining > 0) {
      targets[i % targets.length].poachers += 1;
      remaining -= 1;
      i += 1;
    }
  };

  const initRangersEven = () => {
    insideCells.forEach((c) => { c.rangers_i = 0; });
    const targets = insideCells.filter((c) => c.isInside && !c.isSaltBasin);
    if (!targets.length) return;
    let remaining = Math.max(0, config.Nrangers);
    let i = 0;
    while (remaining > 0) {
      targets[i % targets.length].rangers_i += 1;
      remaining -= 1;
      i += 1;
    }
  };

  const captureSimulationFrame = () => grid_cells.map((cell) => ({
    index: cell.index,
    rhinos: cell.rhinos,
    poachers: cell.poachers,
    rangers: cell.rangers_i || 0,
  }));

  const clearSimLayer = () => {
    if (!controls.simLayer) return;
    while (controls.simLayer.firstChild) {
      controls.simLayer.removeChild(controls.simLayer.firstChild);
    }
  };

  const cellPercentCenter = (cell) => ({
    left: ((cell.col + 0.5) / gridCols) * 100,
    top: ((cell.row + 0.5) / gridRows) * 100,
  });

  const offsetPercentForIndex = (n) => {
    const pattern = [
      [0, 0], [0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25],
      [0.18, 0.18], [-0.18, 0.18], [0.18, -0.18], [-0.18, -0.18],
    ];
    const p = pattern[n % pattern.length];
    return {
      x: p[0] + (((Math.floor(n / pattern.length) % 3) - 1) * 0.12),
      y: p[1] + ((Math.floor(n / (pattern.length * 3)) % 3) - 1) * 0.12,
    };
  };

  const addSimDotsForCount = (cell, count, cls) => {
    if (!controls.simLayer || !cell || count <= 0) return;
    const center = cellPercentCenter(cell);
    const cellW = 100 / gridCols;
    const cellH = 100 / gridRows;
    const maxDotsPerCell = 18;
    const renderCount = Math.min(count, maxDotsPerCell);
    for (let i = 0; i < renderCount; i += 1) {
      const offset = offsetPercentForIndex(i);
      const dot = document.createElement('div');
      dot.className = `sim-dot ${cls}`;
      dot.style.left = `${center.left + (offset.x * cellW)}%`;
      dot.style.top = `${center.top + (offset.y * cellH)}%`;
      controls.simLayer.appendChild(dot);
    }
  };

  const applySimulationFrame = (frame) => {
    clearSimLayer();
    frame.forEach((data) => {
      const cell = grid_cells.find((cellData) => cellData.index === data.index);
      if (!cell || !cell.element) return;
      if (config.showRhinoDots) addSimDotsForCount(cell, data.rhinos || 0, 'sim-dot-rhino');
      if (config.showPoacherDots) addSimDotsForCount(cell, data.poachers || 0, 'sim-dot-hunter');
    });
    window.currentSimulationFrame = frame;
    renderCellInspector();
  };

  const playSimulationHistory = async (history, speedMs = 220) => {
    if (!history || !history.length) return;
    controls.statusRow.textContent = 'Playing simulation replay...';
    if (controls.timelineFill) controls.timelineFill.style.width = '0%';
    for (let idx = 0; idx < history.length; idx += 1) {
      applySimulationFrame(history[idx]);
      if (controls.timelineFill) {
        const pct = Math.round(((idx + 1) / history.length) * 100);
        controls.timelineFill.style.width = `${pct}%`;
      }
      await sleep(speedMs);
    }
    controls.statusRow.textContent = 'Replay complete';
    updateCellHeatmap();
    updateRoadVisibility();
    updateWaterholeVisibility();
    updateBoundaryVisibility();
    updateSaltBasinVisibility();
    updateAxesVisibility();
    updateGridVisibility();
    updateLegendVisibility();
    updateCameraDisplay();
    updateCameraCoverage();
  };

  const runOneCycle = (options = {}) => {
    const initRangersFn = options.initRangersFn || initRangers;
    const initRhinosFn = options.initRhinosFn || initRhinos;
    const initPoachersFn = options.initPoachersFn || initPoachers;
    const placeCamerasFn = options.placeCamerasFn || (() => placeCamerasOptimal('optimal'));

    resetSimulation();
    placeCamerasFn();
    initRangersFn();
    initRhinosFn();
    initPoachersFn();
    const history = [];

    history.push(captureSimulationFrame());
    moveRhinos(1);
    history.push(captureSimulationFrame());
    const rhinosPoached = movePoachers(1);
    history.push(captureSimulationFrame());

    const detectResult = detectPoachers();
    return {
      PI: (detectResult && Number.isFinite(detectResult.PI)) ? detectResult.PI : 0,
      Efficiency: (detectResult && Number.isFinite(detectResult.Efficiency)) ? detectResult.Efficiency : 0,
      rhinosPoached,
      history,
    };
  };

  window.runMonteCarlo = (N = 100) => {
    const PI_values = [];
    const Eff_values = [];

    for (let i = 0; i < N; i += 1) {
      const { PI, Efficiency } = runOneCycle();
      PI_values.push(PI);
      Eff_values.push(Efficiency);
    }

    const mean = (arr) => arr.reduce((sum, v) => sum + v, 0) / arr.length;
    const variance = (arr, avg) => arr.reduce((sum, v) => sum + ((v - avg) ** 2), 0) / arr.length;

    const PI_mean = mean(PI_values);
    const PI_var = variance(PI_values, PI_mean);
    const Eff_mean = mean(Eff_values);
    const Eff_var = variance(Eff_values, Eff_mean);

    const result = { PI_mean, PI_var, Eff_mean, Eff_var, runs: N };
    console.log('Monte Carlo result', result);
    return result;
  };

  const colorForWeight = (w) => {
    // Single palette only: low weight -> light, high weight -> strong red.
    const r = Math.round(255 - (55 * (1 - w)));
    const g = Math.round(250 - (200 * w));
    const b = Math.round(240 - (220 * w));
    return `rgb(${r},${g},${b})`;
  };

  const updateCellHeatmap = () => {
    const weights = grid_cells.map((c) => c.W_i_norm || 0);
    const minW = Math.min(...weights);
    const maxW = Math.max(...weights);
    grid_cells.forEach((c) => {
      const normalized = maxW > minW ? ((c.W_i_norm || 0) - minW) / (maxW - minW) : 0;
      if (!c.isInside || c.isSaltBasin) {
        c.element.style.background = 'rgba(192, 192, 192, 0.38)';
      } else if (config.showHeatmap) {
        c.element.style.background = colorForWeight(normalized);
      } else {
        c.element.style.background = 'rgba(251,254,255,0.95)';
      }
      c.element.style.color = '#102a43';
      c.element.textContent = '';
    });
  };

  const formatUSD = (value) => {
    const safe = Number.isFinite(value) ? value : 0;
    return `$${Math.round(safe).toLocaleString('en-US')}`;
  };

  const getCellCameraCost = (cell) => {
    const count = cell.cameraCount_i || 0;
    if (count <= 0) return 0;
    return count * config.C1;
  };

  const cameraSpendBreakdown = () => {
    const totals = insideCells.reduce((acc, c) => {
      const positions = Array.isArray(c.cameraPositions) ? c.cameraPositions : [];
      positions.forEach((cam) => {
        if (cam.type === 2) acc.type2 += 1;
        else acc.type1 += 1;
      });
      return acc;
    }, { type1: 0, type2: 0 });
    const type1Count = totals.type1;
    const type2Count = totals.type2;
    const totalCameras = type1Count + type2Count;
    const spent = insideCells.reduce((sum, c) => sum + getCellCameraCost(c), 0);
    return {
      type1Count,
      type2Count,
      totalCameras,
      spent,
      pool: insideCells.reduce((sum, c) => sum + (c.Budget_i || 0), 0),
    };
  };

  const updateBudgetBreakdown = () => {
    if (!controls.budgetBreakdown) return;
    const summary = cameraSpendBreakdown();
    const remaining = Math.max(0, config.B_total - summary.spent);
    controls.budgetBreakdown.textContent =
      `Budget uses W_i_norm for per-cell allocation. Camera spend ${formatUSD(summary.spent)} = ` +
      `${summary.totalCameras} cameras (type1=${summary.type1Count}, type2=${summary.type2Count}). ` +
      `Camera pool ${formatUSD(summary.pool)} | Remaining global budget ${formatUSD(remaining)}.`;
  };

  const updateCameraRadiusInfo = () => {
    if (!controls.cameraRadiusInfo) return;
    controls.cameraRadiusInfo.textContent = `Camera radius: Type 1 uses R1=${config.R1}m, Type 2 uses R2=${config.R2}m (displayed at 0.1x scale).`;
  };

  const setResultMetrics = (pi, efficiency, prefix = 'Result', meta = null) => {
    const safePI = Number.isFinite(pi) ? pi : 0;
    const safeEff = Number.isFinite(efficiency) ? efficiency : 0;
    const detected = meta && Number.isFinite(meta.detected) ? meta.detected : null;
    const total = meta && Number.isFinite(meta.total) ? meta.total : null;
    const cost = meta && Number.isFinite(meta.cost) ? meta.cost : null;
    const piDetail = (detected !== null && total !== null)
      ? `${safePI.toFixed(4)} (${detected}/${total})`
      : safePI.toFixed(4);
    const costDetail = cost !== null ? ` | Cost=${formatUSD(cost)}` : '';
    if (controls.resultMetrics) {
      controls.resultMetrics.textContent = `${prefix} | PI (Detected/Total) = ${piDetail} | Efficiency (PI/Cost) = ${safeEff.toExponential(4)}${costDetail}`;
    }
  };

  const updateRoadVisibility = () => {
    roadElements.forEach((el) => { el.style.display = config.showRoads ? '' : 'none'; });
  };

  const updateWaterholeVisibility = () => {
    waterholeElements.forEach((el) => { el.style.display = config.showWaterholes ? '' : 'none'; });
  };

  const updateBoundaryVisibility = () => {
    borderElements.forEach((el) => { el.style.display = config.showBoundary ? '' : 'none'; });
  };

  const updateSaltBasinVisibility = () => {
    saltBasinElements.forEach((el) => { el.style.display = config.showSaltBasin ? '' : 'none'; });
  };

  const updateAxesVisibility = () => {
    if (controls.axisX) controls.axisX.style.display = config.showAxes ? '' : 'none';
    if (controls.axisY) controls.axisY.style.display = config.showAxes ? '' : 'none';
  };

  const updateGridVisibility = () => {
    if (controls.gridOverlay) controls.gridOverlay.style.display = config.showGrid ? '' : 'none';
  };

  const updateLegendVisibility = () => {
    if (controls.legendPanel) controls.legendPanel.style.display = config.showLegend ? '' : 'none';
  };

  const updateCameraDisplay = () => {
    grid_cells.forEach((c) => {
      if (c.element) {
        c.element.classList.remove('camera');
        const current = c.element.dataset.tooltip || c.element.title || '';
        const updated = current.replace(/\nCameras=[0-9]+/, '');
        c.element.dataset.tooltip = updated;
        c.element.title = updated;
      }
    });

    while (cameraDotsGroup.firstChild) {
      cameraDotsGroup.removeChild(cameraDotsGroup.firstChild);
    }

    if (config.showCameras) {
      grid_cells.forEach((cell) => {
        if (!cell.has_camera) return;
        const positions = Array.isArray(cell.cameraPositions) ? cell.cameraPositions : [];
        if (!positions.length) return;
        if (cell.element) {
          const current = cell.element.dataset.tooltip || cell.element.title || '';
          const updated = current.replace(/\nCameras=[0-9]+/, '') + `\nCameras=${positions.length}`;
          cell.element.dataset.tooltip = updated;
          cell.element.title = updated;
        }

        positions.forEach((cam) => {
          const [cx, cy] = projectWorldToSvg([cam.x, cam.y]);
          const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          dot.setAttribute('cx', cx);
          dot.setAttribute('cy', cy);
          dot.setAttribute('r', '2.2');
          dot.setAttribute('fill', cam.type === 2 ? '#f97316' : '#2563eb');
          dot.setAttribute('stroke', 'white');
          dot.setAttribute('stroke-width', '0.9');
          dot.setAttribute('pointer-events', 'none');
          cameraDotsGroup.appendChild(dot);
        });

        const count = positions.length;
        if (count > 1) {
          const anchor = positions[0];
          const [cx, cy] = projectWorldToSvg([anchor.x, anchor.y]);
          const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          label.setAttribute('x', cx + 9);
          label.setAttribute('y', cy - 6);
          label.setAttribute('fill', '#0f172a');
          label.setAttribute('font-size', '11');
          label.setAttribute('font-weight', '700');
          label.setAttribute('pointer-events', 'none');
          label.textContent = String(count);
          cameraDotsGroup.appendChild(label);
        }
      });
    }

    updateBudgetBreakdown();
    updateCameraCoverage();
    renderCellInspector();
  };

  const projectWorldToSvg = ([x, y]) => {
    const px = ((x - worldMinX) / (worldMaxX - worldMinX)) * 2000;
    const py = (1 - (y - worldMinY) / (worldMaxY - worldMinY)) * 800;
    return [px, py];
  };

  const updateCameraCoverage = () => {
    if (!cameraCoverageGroup) return;
    while (cameraCoverageGroup.firstChild) {
      cameraCoverageGroup.removeChild(cameraCoverageGroup.firstChild);
    }
    if (!config.showCameraCoverage) return;

    const metersToSvgRadius = (meters) => {
      const worldUnits = (meters / 1000) * 0.1; // show at 0.1x scale
      return (worldUnits / (worldMaxX - worldMinX)) * 2000;
    };

    grid_cells.forEach((cell) => {
      const positions = Array.isArray(cell.cameraPositions) ? cell.cameraPositions : [];
      positions.forEach((cam) => {
        const [cx, cy] = projectWorldToSvg([cam.x, cam.y]);
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', cx);
        circle.setAttribute('cy', cy);
        const radiusMeters = cam.type === 2 ? config.R2 : config.R1;
        circle.setAttribute('r', metersToSvgRadius(radiusMeters));
        circle.setAttribute('fill', cam.type === 2 ? 'rgba(249, 115, 22, 0.12)' : 'rgba(37, 99, 235, 0.12)');
        circle.setAttribute('stroke', cam.type === 2 ? 'rgba(249, 115, 22, 0.55)' : 'rgba(37, 99, 235, 0.5)');
        circle.setAttribute('stroke-width', '1.5');
        circle.setAttribute('pointer-events', 'none');
        cameraCoverageGroup.appendChild(circle);
      });
    });
  };

  const placeCamerasOptimal = (mode = 'optimal') => {
    insideCells.forEach((c) => {
      c.cameraType_i = 0;
      c.cameraCount_i = 0;
      c.cameraPositions = [];
      c.has_camera = false;
    });

    const isInsideParkAndHabitat = (x, y) => {
      if (!pointInPolygon([x, y], coords)) return false;
      if (pointInPolygon([x, y], saltBasinCoords)) return false;
      return true;
    };

    const sampleValidPointInCell = (cell) => {
      const xMin = worldMinX + cell.col * cellSize;
      const xMax = xMin + cellSize;
      const yMax = worldMaxY - cell.row * cellSize;
      const yMin = yMax - cellSize;
      const margin = 0.02;
      const cx = cell.center[0];
      const cy = cell.center[1];

      if (isInsideParkAndHabitat(cx, cy)) return [cx, cy];

      const gridN = 7;
      for (let gy = 0; gy < gridN; gy += 1) {
        for (let gx = 0; gx < gridN; gx += 1) {
          const x = xMin + margin + ((gx + 0.5) / gridN) * (cellSize - 2 * margin);
          const y = yMin + margin + ((gy + 0.5) / gridN) * (cellSize - 2 * margin);
          if (isInsideParkAndHabitat(x, y)) return [x, y];
        }
      }
      return null;
    };

    const eligible = insideCells.filter((c) => (c.PS_i || 0) > 0 && sampleValidPointInCell(c));
    if (!eligible.length) {
      updateCameraDisplay();
      return;
    }

    const centerCore = (cell) => {
      const x = cell.center?.[0] || 0;
      const y = cell.center?.[1] || 0;
      return Math.abs(x) <= 4.5 && Math.abs(y) <= 2.8;
    };
    const maxCenterDist = Math.hypot((worldMaxX - worldMinX) / 2, (worldMaxY - worldMinY) / 2) || 1;
    const enriched = eligible.map((cell) => {
      const cx = cell.center?.[0] || 0;
      const cy = cell.center?.[1] || 0;
      const distNorm = Math.max(0, Math.min(1, Math.hypot(cx, cy) / maxCenterDist));
      const psNorm = sum_PS > 0 ? ((cell.PS_i || 0) / sum_PS) : 0;
      return { cell, distNorm, psNorm };
    });

    const strictOuter = enriched.filter((e) => !centerCore(e.cell) && e.distNorm >= 0.55);
    const fallbackOuter = enriched.filter((e) => !centerCore(e.cell));
    const chosen = strictOuter.length ? strictOuter : (fallbackOuter.length ? fallbackOuter : enriched);

    const sortedPool = chosen
      .sort((a, b) => {
        const scoreA = mode === 'even'
          ? ((a.distNorm * 0.7) + (0.3 / (1 + (a.cell.cameraCount_i || 0))))
          : ((a.distNorm * 0.55) + (a.psNorm * 0.45));
        const scoreB = mode === 'even'
          ? ((b.distNorm * 0.7) + (0.3 / (1 + (b.cell.cameraCount_i || 0))))
          : ((b.distNorm * 0.55) + (b.psNorm * 0.45));
        if (Math.abs(scoreB - scoreA) < 1e-9) return a.cell.index - b.cell.index;
        return scoreB - scoreA;
      })
      .map((e) => e.cell);

    const units = Math.floor(config.B_total / Math.max(1, config.C1));
    if (!sortedPool.length || units <= 0) {
      updateCameraDisplay();
      return;
    }

    // Spread-first pass.
    let remainingUnits = units;
    for (let i = 0; i < sortedPool.length && remainingUnits > 0; i += 1) {
      const cell = sortedPool[i];
      cell.cameraCount_i = 1;
      cell.cameraType_i = 1;
      cell.has_camera = true;
      remainingUnits -= 1;
    }

    // Round-robin pass for remaining budget units.
    let idx = 0;
    while (remainingUnits > 0) {
      const cell = sortedPool[idx % sortedPool.length];
      cell.cameraCount_i += 1;
      cell.cameraType_i = 1;
      cell.has_camera = true;
      remainingUnits -= 1;
      idx += 1;
    }

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));
    const metersToWorld = (m) => m / 1000;
    const R1w = metersToWorld(config.R1);
    const R2w = metersToWorld(config.R2);
    const minGap = Math.max(0.02, 2 * Math.max(R1w, R2w) * 0.1);
    const delta = 0.8;
    const placedGlobal = [];
    const maxDist = Math.hypot((worldMaxX - worldMinX) / 2, (worldMaxY - worldMinY) / 2) || 1;

    const hasOverlap = (x, y) => placedGlobal.some((p) => Math.hypot(x - p.x, y - p.y) < minGap);

    const placeWithFallback = (cell, preferredRadius, startAngle, type) => {
      const xMin = worldMinX + cell.col * cellSize;
      const xMax = xMin + cellSize;
      const yMax = worldMaxY - cell.row * cellSize;
      const yMin = yMax - cellSize;
      const cx = cell.center[0];
      const cy = cell.center[1];
      const margin = 0.02;
      const isValid = (x, y) =>
        x >= (xMin + margin) && x <= (xMax - margin) &&
        y >= (yMin + margin) && y <= (yMax - margin) &&
        isInsideParkAndHabitat(x, y);

      for (let t = 0; t < 18; t += 1) {
        const angle = startAngle + (t * (Math.PI / 9));
        const radius = clamp(preferredRadius + (0.01 * t), 0.06, 0.46);
        const x = clamp(cx + radius * Math.cos(angle), xMin + margin, xMax - margin);
        const y = clamp(cy + radius * Math.sin(angle), yMin + margin, yMax - margin);
        if (isValid(x, y) && !hasOverlap(x, y)) {
          const cam = { x, y, type };
          placedGlobal.push(cam);
          return cam;
        }
      }

      // Boundary-aware fallback: dense scan of the cell for a valid, non-overlapping point.
      const desiredX = clamp(cx + preferredRadius * Math.cos(startAngle), xMin + margin, xMax - margin);
      const desiredY = clamp(cy + preferredRadius * Math.sin(startAngle), yMin + margin, yMax - margin);
      const gridN = 11;
      let best = null;
      let bestDist = Infinity;
      for (let gy = 0; gy < gridN; gy += 1) {
        for (let gx = 0; gx < gridN; gx += 1) {
          const x = xMin + margin + ((gx + 0.5) / gridN) * (cellSize - 2 * margin);
          const y = yMin + margin + ((gy + 0.5) / gridN) * (cellSize - 2 * margin);
          if (!isValid(x, y) || hasOverlap(x, y)) continue;
          const d = Math.hypot(x - desiredX, y - desiredY);
          if (d < bestDist) {
            bestDist = d;
            best = { x, y, type };
          }
        }
      }
      if (best) {
        placedGlobal.push(best);
        return best;
      }

      return null;
    };

    sortedPool.forEach((cell) => {
      const n = cell.cameraCount_i || 0;
      cell.cameraPositions = [];
      if (n <= 0) {
        cell.has_camera = false;
        cell.cameraType_i = 0;
        return;
      }

      const cx = cell.center[0];
      const cy = cell.center[1];
      const dx = (1 / ((cell.R_min_i || 0) + 1)) - (1 / ((cell.B_min_i || 0) + 1));
      const dy = (1 / ((cell.W_min_i || 0) + 1)) - (1 / ((cell.B_max_i || 0) + 1));
      const mag = Math.hypot(dx, dy);
      const ux = mag > 0 ? (dx / mag) : 0;
      const uy = mag > 0 ? (dy / mag) : 0;
      const px = -uy;
      const py = ux;

      const distNorm = Math.hypot(cx, cy) / maxDist;
      const psNorm = sum_PS > 0 ? ((cell.PS_i || 0) / sum_PS) : 0;
      const baseRadius = clamp(0.16 + 0.18 * distNorm + 0.12 * psNorm, 0.12, 0.42);

      if (n >= 1) {
        const a1 = Math.atan2(uy, ux);
        const r1 = Math.max(baseRadius, delta * R1w * 4);
        const cam1 = placeWithFallback(cell, r1, a1, 1);
        if (cam1) cell.cameraPositions.push(cam1);
      }
      if (n >= 2) {
        const a2 = Math.atan2(py, px);
        const r2 = Math.max(baseRadius * 0.95, delta * R2w * 2.5);
        const cam2 = placeWithFallback(cell, r2, a2, 2);
        if (cam2) cell.cameraPositions.push(cam2);
      }
      if (n > 2) {
        for (let k = 3; k <= n; k += 1) {
          const angle = (2 * Math.PI * k) / n;
          const radial = Math.max((cell.PS_i || 0) * R1w, baseRadius);
          const cam = placeWithFallback(cell, radial, angle, (k % 2 === 0 ? 2 : 1));
          if (cam) cell.cameraPositions.push(cam);
        }
      }

      cell.cameraCount_i = cell.cameraPositions.length;
      cell.has_camera = cell.cameraCount_i > 0;
      cell.cameraType_i = cell.cameraPositions.some((cam) => cam.type === 2) ? 2 : 1;
    });

    updateCameraDisplay();
  };

  const placeCamerasControl = (spreadMode = 'uniform') => {
    insideCells.forEach((c) => {
      c.cameraType_i = 0;
      c.cameraCount_i = 0;
      c.cameraPositions = [];
      c.has_camera = false;
    });

    const isInsideParkAndHabitat = (x, y) => {
      if (!pointInPolygon([x, y], coords)) return false;
      if (pointInPolygon([x, y], saltBasinCoords)) return false;
      return true;
    };

    const sampleValidPointInCell = (cell) => {
      const xMin = worldMinX + cell.col * cellSize;
      const xMax = xMin + cellSize;
      const yMax = worldMaxY - cell.row * cellSize;
      const yMin = yMax - cellSize;
      const margin = 0.02;
      const cx = cell.center[0];
      const cy = cell.center[1];

      if (isInsideParkAndHabitat(cx, cy)) return [cx, cy];
      const gridN = 7;
      for (let gy = 0; gy < gridN; gy += 1) {
        for (let gx = 0; gx < gridN; gx += 1) {
          const x = xMin + margin + ((gx + 0.5) / gridN) * (cellSize - 2 * margin);
          const y = yMin + margin + ((gy + 0.5) / gridN) * (cellSize - 2 * margin);
          if (isInsideParkAndHabitat(x, y)) return [x, y];
        }
      }
      return null;
    };

    const eligible = insideCells
      .map((c) => ({ cell: c, anchor: sampleValidPointInCell(c) }))
      .filter((e) => e.anchor);

    const units = Math.floor(config.B_total / Math.max(1, config.C1));
    if (!eligible.length || units <= 0) {
      updateCameraDisplay();
      return;
    }

    const ordered = [];
    if (spreadMode === 'even') {
      const remaining = [...eligible];
      remaining.sort((a, b) => a.cell.index - b.cell.index);
      ordered.push(remaining.shift());
      while (remaining.length) {
        let bestIdx = 0;
        let bestScore = -Infinity;
        for (let i = 0; i < remaining.length; i += 1) {
          const cand = remaining[i];
          let minDist = Infinity;
          for (let j = 0; j < ordered.length; j += 1) {
            const picked = ordered[j];
            const d = Math.hypot(cand.cell.center[0] - picked.cell.center[0], cand.cell.center[1] - picked.cell.center[1]);
            if (d < minDist) minDist = d;
          }
          if (minDist > bestScore) {
            bestScore = minDist;
            bestIdx = i;
          }
        }
        ordered.push(remaining.splice(bestIdx, 1)[0]);
      }
    } else {
      eligible.sort((a, b) => a.cell.index - b.cell.index).forEach((e) => ordered.push(e));
    }

    let remainingUnits = units;
    let cursor = 0;
    while (remainingUnits > 0) {
      const entry = ordered[cursor % ordered.length];
      entry.cell.cameraCount_i += 1;
      entry.cell.has_camera = true;
      remainingUnits -= 1;
      cursor += 1;
    }

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));
    const metersToWorld = (m) => m / 1000;
    const minGap = Math.max(0.02, 2 * Math.max(metersToWorld(config.R1), metersToWorld(config.R2)) * 0.1);
    const placedGlobal = [];
    const hasOverlap = (x, y) => placedGlobal.some((p) => Math.hypot(x - p.x, y - p.y) < minGap);

    const placeControlPoint = (cell, anchor, k, n, type) => {
      const xMin = worldMinX + cell.col * cellSize;
      const xMax = xMin + cellSize;
      const yMax = worldMaxY - cell.row * cellSize;
      const yMin = yMax - cellSize;
      const margin = 0.02;
      const [ax, ay] = anchor;
      const phase = ((cell.index * 0.47) % 1) * Math.PI * 2;

      for (let t = 0; t < 28; t += 1) {
        const frac = n > 1 ? (k / (n - 1)) : 0;
        const angle = phase + (2 * Math.PI * (k + t)) / Math.max(1, n) + (t * 0.22);
        const radius = clamp(0.09 + (0.28 * frac) + (0.01 * t), 0.05, 0.44);
        const x = clamp(ax + radius * Math.cos(angle), xMin + margin, xMax - margin);
        const y = clamp(ay + radius * Math.sin(angle), yMin + margin, yMax - margin);
        if (isInsideParkAndHabitat(x, y) && !hasOverlap(x, y)) {
          const cam = { x, y, type };
          placedGlobal.push(cam);
          return cam;
        }
      }

      const gridN = 11;
      let best = null;
      let bestDist = Infinity;
      for (let gy = 0; gy < gridN; gy += 1) {
        for (let gx = 0; gx < gridN; gx += 1) {
          const x = xMin + margin + ((gx + 0.5) / gridN) * (cellSize - 2 * margin);
          const y = yMin + margin + ((gy + 0.5) / gridN) * (cellSize - 2 * margin);
          if (!isInsideParkAndHabitat(x, y) || hasOverlap(x, y)) continue;
          const d = Math.hypot(x - ax, y - ay);
          if (d < bestDist) {
            bestDist = d;
            best = { x, y, type };
          }
        }
      }
      if (best) {
        placedGlobal.push(best);
        return best;
      }
      return null;
    };

    ordered.forEach((entry) => {
      const cell = entry.cell;
      const anchor = entry.anchor;
      const n = cell.cameraCount_i || 0;
      cell.cameraPositions = [];
      if (n <= 0) return;
      for (let k = 0; k < n; k += 1) {
        const type = (k % 2 === 1) ? 2 : 1;
        const cam = placeControlPoint(cell, anchor, k, n, type);
        if (cam) cell.cameraPositions.push(cam);
      }
      cell.cameraCount_i = cell.cameraPositions.length;
      cell.has_camera = cell.cameraCount_i > 0;
      cell.cameraType_i = cell.cameraPositions.some((cam) => cam.type === 2) ? 2 : 1;
    });

    updateCameraDisplay();
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let simulationBusy = false;

  const executeSimulation = async (options = {}) => {
    if (simulationBusy) return;
    simulationBusy = true;
    if (controls.runBtn) controls.runBtn.disabled = true;
    if (controls.controlUniformBtn) controls.controlUniformBtn.disabled = true;
    if (controls.controlEvenBtn) controls.controlEvenBtn.disabled = true;

    const modeLabel = options.modeLabel || 'Default';
    const placeCamerasFn = options.placeCamerasFn || (() => placeCamerasOptimal('optimal'));
    const initRangersFn = options.initRangersFn || initRangers;
    const initRhinosFn = options.initRhinosFn || initRhinos;
    const initPoachersFn = options.initPoachersFn || initPoachers;

    try {
      // No user input for main variables: loaded from config constants.
      config.showRoads = controls.roadToggle ? controls.roadToggle.checked : config.showRoads;
      config.showWaterholes = controls.waterToggle ? controls.waterToggle.checked : config.showWaterholes;
      config.showBoundary = controls.boundaryToggle ? controls.boundaryToggle.checked : config.showBoundary;
      config.showSaltBasin = controls.saltBasinToggle ? controls.saltBasinToggle.checked : config.showSaltBasin;
      config.showAxes = controls.axesToggle ? controls.axesToggle.checked : config.showAxes;
      config.showGrid = controls.gridToggle ? controls.gridToggle.checked : config.showGrid;
      config.showCameras = controls.cameraToggle ? controls.cameraToggle.checked : config.showCameras;
      config.showCameraCoverage = controls.cameraCoverageToggle ? controls.cameraCoverageToggle.checked : config.showCameraCoverage;
      config.showRhinoDots = controls.rhinoDotsToggle ? controls.rhinoDotsToggle.checked : config.showRhinoDots;
      config.showPoacherDots = controls.poacherDotsToggle ? controls.poacherDotsToggle.checked : config.showPoacherDots;
      config.showHeatmap = controls.heatmapToggle ? controls.heatmapToggle.checked : config.showHeatmap;
      config.showLegend = controls.legendToggle ? controls.legendToggle.checked : config.showLegend;
      applyInputsToConfig();

      placeCamerasFn();
      resetSimulation();
      initRangersFn();
      initRhinosFn();
      initPoachersFn();

      const history = [];
      let totalPoached = 0;
      const totalSteps = 12;
      const totalRhinosNow = getTotalRhinos();
      history.push(captureSimulationFrame());
      if (controls.timelineFill) controls.timelineFill.style.width = '0%';
      controls.statusRow.textContent = `Simulation running... spawned rhinos=${totalRhinosNow}`;

      for (let step = 0; step < totalSteps; step += 1) {
        moveRhinos(1);
        totalPoached += movePoachers(1);
        history.push(captureSimulationFrame());
        if (controls.timelineFill) {
          controls.timelineFill.style.width = `${Math.round(((step + 1) / totalSteps) * 100)}%`;
        }
        controls.statusRow.textContent = `Simulation running... step ${step + 1}/${totalSteps}`;
        await sleep(70);
      }

      const detectResult = detectPoachers();
    const result = {
      PI: (detectResult && Number.isFinite(detectResult.PI)) ? detectResult.PI : 0,
      Efficiency: (detectResult && Number.isFinite(detectResult.Efficiency)) ? detectResult.Efficiency : 0,
      rhinosPoached: totalPoached,
      history,
    };

    window.lastSimulationHistory = result.history;
    const spend = cameraSpendBreakdown();
    setResultMetrics(result.PI, result.Efficiency, modeLabel, {
      detected: (detectResult && Number.isFinite(detectResult.DetectedPoachers)) ? detectResult.DetectedPoachers : 0,
      total: (detectResult && Number.isFinite(detectResult.TotalPoachers)) ? detectResult.TotalPoachers : 0,
      cost: (detectResult && Number.isFinite(detectResult.totalCost)) ? detectResult.totalCost : spend.spent,
    });
    if (controls.monteStatus) {
      if (modeLabel && modeLabel.toLowerCase().includes('monte')) {
        controls.monteStatus.textContent = `${modeLabel}: PI=${result.PI.toFixed(4)} | Eff=${result.Efficiency.toExponential(4)}`;
      } else {
        controls.monteStatus.textContent = '';
      }
    }
      const finalSummary = `Sim complete: Budget=${config.B_total}, Personnel=${config.Nrangers}, RhinoDensity=${config.RhinoDensity}, ` +
        `Cameras=${spend.type1Count + spend.type2Count} (C1=${spend.type1Count}, C2=${spend.type2Count}, Spend=${formatUSD(spend.spent)}), ` +
        `SpawnedRhinos=${totalRhinosNow}, Poached=${result.rhinosPoached}`;
      controls.statusRow.textContent = finalSummary;
      await playSimulationHistory(result.history, 160);
      controls.statusRow.textContent = finalSummary;
    } catch (err) {
      controls.statusRow.textContent = `Simulation error: ${err && err.message ? err.message : String(err)}`;
    } finally {
      simulationBusy = false;
      if (controls.runBtn) controls.runBtn.disabled = false;
      if (controls.controlUniformBtn) controls.controlUniformBtn.disabled = false;
      if (controls.controlEvenBtn) controls.controlEvenBtn.disabled = false;
    }
  };

  const runSimulation = async () => executeSimulation({ modeLabel: 'Default' });
  const runControlUniform = async () => executeSimulation({
    modeLabel: 'Control Uniform',
    placeCamerasFn: () => placeCamerasControl('uniform'),
    initRangersFn: initRangers,
    initRhinosFn: initRhinosUniform,
    initPoachersFn: initPoachersUniform,
  });
  const runControlEven = async () => executeSimulation({
    modeLabel: 'Control Even',
    placeCamerasFn: () => placeCamerasControl('even'),
    initRangersFn: initRangersEven,
    initRhinosFn: initRhinos,
    initPoachersFn: initPoachers,
  });

  if (controls.runBtn) controls.runBtn.addEventListener('click', runSimulation);
  if (controls.controlUniformBtn) controls.controlUniformBtn.addEventListener('click', runControlUniform);
  if (controls.controlEvenBtn) controls.controlEvenBtn.addEventListener('click', runControlEven);

  if (controls.loadConstantsBtn) {
    controls.loadConstantsBtn.addEventListener('click', () => {
      try {
        const params = JSON.parse(controls.constantsJsonInput.value || '{}');
        Object.keys(params).forEach((k) => {
          if (Object.prototype.hasOwnProperty.call(config, k)) {
            config[k] = params[k];
          }
        });
        controls.statusRow.textContent = 'Constants loaded';
      } catch (e) {
        controls.statusRow.textContent = `Constants JSON parse error: ${e.message}`;
      }
    });
  }

  if (controls.downloadConstantsBtn) {
    controls.downloadConstantsBtn.addEventListener('click', () => {
      const payload = JSON.stringify(config, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'constants.json';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  if (controls.playReplayBtn) {
    controls.playReplayBtn.addEventListener('click', async () => {
    if (!window.lastSimulationHistory || !window.lastSimulationHistory.length) {
      controls.statusRow.textContent = 'Run simulation first to generate replay history.';
      return;
    }
    await playSimulationHistory(window.lastSimulationHistory, 220);
    });
  }

  if (controls.monteBtn) {
    controls.monteBtn.addEventListener('click', () => {
      applyInputsToConfig();
      const N = controls.monteRuns ? Math.max(1, Number(controls.monteRuns.value) || 100) : 100;
      const result = window.runMonteCarlo(N);
      if (controls.monteStatus) {
        controls.monteStatus.textContent =
          `Monte Carlo (${N}): PI_mean=${result.PI_mean.toFixed(4)}, Eff_mean=${result.Eff_mean.toExponential(4)}`;
      }
      setResultMetrics(result.PI_mean, result.Eff_mean, `Monte Carlo (${N})`);
    });
  }

  if (controls.roadToggle) controls.roadToggle.addEventListener('change', () => { config.showRoads = controls.roadToggle.checked; updateRoadVisibility(); });
  if (controls.waterToggle) controls.waterToggle.addEventListener('change', () => { config.showWaterholes = controls.waterToggle.checked; updateWaterholeVisibility(); });
  if (controls.boundaryToggle) controls.boundaryToggle.addEventListener('change', () => { config.showBoundary = controls.boundaryToggle.checked; updateBoundaryVisibility(); });
  if (controls.saltBasinToggle) controls.saltBasinToggle.addEventListener('change', () => { config.showSaltBasin = controls.saltBasinToggle.checked; updateSaltBasinVisibility(); });
  if (controls.axesToggle) controls.axesToggle.addEventListener('change', () => { config.showAxes = controls.axesToggle.checked; updateAxesVisibility(); });
  if (controls.gridToggle) controls.gridToggle.addEventListener('change', () => { config.showGrid = controls.gridToggle.checked; updateGridVisibility(); });
  if (controls.cameraToggle) controls.cameraToggle.addEventListener('change', () => { config.showCameras = controls.cameraToggle.checked; updateCameraDisplay(); });
  if (controls.cameraCoverageToggle) controls.cameraCoverageToggle.addEventListener('change', () => { config.showCameraCoverage = controls.cameraCoverageToggle.checked; updateCameraCoverage(); });
  if (controls.rhinoDotsToggle) controls.rhinoDotsToggle.addEventListener('change', () => {
    config.showRhinoDots = controls.rhinoDotsToggle.checked;
    applySimulationFrame(window.currentSimulationFrame || captureSimulationFrame());
  });
  if (controls.poacherDotsToggle) controls.poacherDotsToggle.addEventListener('change', () => {
    config.showPoacherDots = controls.poacherDotsToggle.checked;
    applySimulationFrame(window.currentSimulationFrame || captureSimulationFrame());
  });
  if (controls.heatmapToggle) controls.heatmapToggle.addEventListener('change', () => { config.showHeatmap = controls.heatmapToggle.checked; updateCellHeatmap(); });
  if (controls.legendToggle) controls.legendToggle.addEventListener('change', () => { config.showLegend = controls.legendToggle.checked; updateLegendVisibility(); });

  updateCellHeatmap();
  updateRoadVisibility();
  updateWaterholeVisibility();
  updateBoundaryVisibility();
  updateSaltBasinVisibility();
  updateAxesVisibility();
  updateGridVisibility();
  updateLegendVisibility();
  updateBudgetBreakdown();
  updateCameraRadiusInfo();
  setResultMetrics(0, 0, 'Default');
  updateCameraDisplay();
  renderCellInspector();

  console.log('V_rhino:', V_rhino);
  console.log('V_poachers:', V_poachers);
  console.log('R1:', R1, 'R2:', R2);
  console.log('Cell 141 metrics:', grid_cells.find((c) => c.index === 141));
  console.log('Cell 142 metrics:', grid_cells.find((c) => c.index === 142));
  console.log('Cell 152 metrics:', grid_cells.find((c) => c.index === 152));

  map.style.position = 'relative';
  map.appendChild(svg);
  controls.statusRow.textContent = 'Ready. Click Run Simulation or a Control Case.';
});
