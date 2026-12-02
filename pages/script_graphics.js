
const canvas = document.getElementById("fractal-canvas");
const ctx = canvas.getContext("2d");

const fractalType = document.getElementById("fractal-type");
const depthInput = document.getElementById("depth");
const depthValue = document.getElementById("depth-value");
const colorInput = document.getElementById("fractal-color");

const angleGroup = document.getElementById("angle-group");
const angleInput = document.getElementById("tree-angle");
const angleValue = document.getElementById("angle-value");

const resetButton = document.getElementById("reset");
const downloadButton = document.getElementById("download");

const fractalName = document.getElementById("fractal-name");
const infoType = document.getElementById("info-type");
const infoDepth = document.getElementById("info-depth");
const infoElements = document.getElementById("info-elements");
const fractalDescription = document.getElementById("fractal-description");

let elementCount = 0;

const fractalInfo = {
    sierpinski: {
        name: "Треугольник Серпинского",
        shortName: "Серпи́нский",
        description: "Фрактал, построенный путём многократного деления треугольника на меньшие треугольники с удалением центральной части."
    },

    koch: {
        name: "Снежинка Коха",
        shortName: "Кох",
        description: "Фрактальная фигура, которая получается путём многократного добавления треугольных выступов к каждой стороне."
    },

    tree: {
        name: "Дерево Пифагора",
        shortName: "Дерево Пифагора",
        description: "Фрактал, состоящий из квадратов и ветвей, которые последовательно образуются из предыдущих элементов."
    },

    mandelbrot: {
        name: "Множество Мандельброта",
        shortName: "Мандельброт",
        description: "Множество комплексных чисел, для которых последовательность z = z² + c остаётся ограниченной."
    },

    julia: {
        name: "Множество Жюлиа",
        shortName: "Жюлиа",
        description: "Фрактал, построенный на основе итераций комплексной функции z = z² + c при фиксированном значении c."
    },

    hilbert: {
        name: "Кривая Гильберта",
        shortName: "Гильберт",
        description: "Непрерывная фрактальная кривая, которая постепенно заполняет квадрат, проходя через всё большее количество точек."
    },

    dragon: {
        name: "Кривая дракона",
        shortName: "Дракон",
        description: "Фрактальная кривая, получаемая последовательным повторением изгибов и поворотов линии."
    },

    levy: {
        name: "Кривая Леви",
        shortName: "Леви",
        description: "Фрактальная кривая, образующаяся путём последовательного деления отрезка и построения на его основе новых отрезков."
    }
};


// ==========================================
// НАСТРОЙКА CANVAS
// ==========================================

function resizeCanvas() {
    const container = document.getElementById("canvas-container");

    if (!container) return;

    const rect = container.getBoundingClientRect();

    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    generateFractal();
}


function clearCanvas() {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    ctx.clearRect(0, 0, width, height);
}


function getFractalColor() {
    return colorInput.value;
}


// ==========================================
// ТРЕУГОЛЬНИК СЕРПИНСКОГО
// ==========================================

function drawSierpinski(x1, y1, x2, y2, x3, y3, depth) {
    if (depth === 0) {
        ctx.beginPath();

        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);

        ctx.closePath();
        ctx.fill();

        elementCount++;
        return;
    }

    const x12 = (x1 + x2) / 2;
    const y12 = (y1 + y2) / 2;

    const x23 = (x2 + x3) / 2;
    const y23 = (y2 + y3) / 2;

    const x31 = (x3 + x1) / 2;
    const y31 = (y3 + y1) / 2;

    drawSierpinski(x1, y1, x12, y12, x31, y31, depth - 1);
    drawSierpinski(x12, y12, x2, y2, x23, y23, depth - 1);
    drawSierpinski(x31, y31, x23, y23, x3, y3, depth - 1);
}


function drawSierpinskiTriangle(depth) {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    const size = Math.min(width - 60, height - 60);

    const x1 = (width - size) / 2;
    const y1 = (height + size * 0.65) / 2;

    const x2 = x1 + size;
    const y2 = y1;

    const x3 = width / 2;
    const y3 = y1 - size * 0.866;

    ctx.fillStyle = getFractalColor();

    drawSierpinski(x1, y1, x2, y2, x3, y3, depth);
}


// ==========================================
// СНЕЖИНКА КОХА
// ==========================================

function drawKochLine(x1, y1, x2, y2, depth) {
    if (depth === 0) {
        ctx.lineTo(x2, y2);
        elementCount++;
        return;
    }

    const dx = (x2 - x1) / 3;
    const dy = (y2 - y1) / 3;

    const x3 = x1 + dx;
    const y3 = y1 + dy;

    const x4 = x1 + 2 * dx;
    const y4 = y1 + 2 * dy;

    const x5 = (x1 + x2) / 2 - Math.sqrt(3) * (y2 - y1) / 6;
    const y5 = (y1 + y2) / 2 + Math.sqrt(3) * (x2 - x1) / 6;

    drawKochLine(x1, y1, x3, y3, depth - 1);
    drawKochLine(x3, y3, x5, y5, depth - 1);
    drawKochLine(x5, y5, x4, y4, depth - 1);
    drawKochLine(x4, y4, x2, y2, depth - 1);
}


function drawKoch(depth) {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    const padding = 50;

    // Учитываем ширину и высоту треугольника
    const maxSizeByWidth = width - padding * 2;
    const maxSizeByHeight = (height - padding * 2) / 0.866;

    const size = Math.min(maxSizeByWidth, maxSizeByHeight);

    const x1 = (width - size) / 2;
    const y1 = height / 2 + size * 0.866 / 3;

    const x2 = x1 + size;
    const y2 = y1;

    const x3 = x1 + size / 2;
    const y3 = y1 - size * 0.866;

    ctx.beginPath();
    ctx.moveTo(x1, y1);

    drawKochLine(x1, y1, x2, y2, depth);
    drawKochLine(x2, y2, x3, y3, depth);
    drawKochLine(x3, y3, x1, y1, depth);

    ctx.strokeStyle = getFractalColor();
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.stroke();
}


// ==========================================
// ДЕРЕВО ПИФАГОРА
// ==========================================

function drawTree(x, y, length, angle, depth) {
    if (depth === 0) return;

    const x2 = x + length * Math.cos(angle);
    const y2 = y - length * Math.sin(angle);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);

    ctx.stroke();

    elementCount++;

    const nextLength = length * 0.72;
    const branchAngle = angleInput.value * Math.PI / 180;

    drawTree(x2, y2, nextLength, angle + branchAngle, depth - 1);
    drawTree(x2, y2, nextLength, angle - branchAngle, depth - 1);
}


function drawPythagorasTree(depth) {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    const startLength = Math.min(width * 0.22, height * 0.28);

    ctx.strokeStyle = getFractalColor();
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    drawTree(width / 2, height - 30, startLength, Math.PI / 2, depth);
}


// ==========================================
// МНОЖЕСТВО МАНДЕЛЬБРОТА
// ==========================================

function drawMandelbrot(depth) {
    const width = canvas.width;
    const height = canvas.height;

    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;

    const centerX = -0.5;

    const scale = Math.min(width / 2.2, height / 1.9);

    const maxIterations = depth * 40;

    const color = getFractalColor();

    const red = parseInt(color.slice(1, 3), 16);
    const green = parseInt(color.slice(3, 5), 16);
    const blue = parseInt(color.slice(5, 7), 16);

    for (let py = 0; py < height; py++) {
        for (let px = 0; px < width; px++) {
            const x0 = (px - width / 2) / scale + centerX;
            const y0 = (height / 2 - py) / scale;

            let x = 0;
            let y = 0;
            let iteration = 0;

            while (x * x + y * y <= 4 && iteration < maxIterations) {
                const xtemp = x * x - y * y + x0;

                y = 2 * x * y + y0;
                x = xtemp;

                iteration++;
            }

            const index = (py * width + px) * 4;

            if (iteration === maxIterations) {
                data[index] = 0;
                data[index + 1] = 0;
                data[index + 2] = 0;
            } else {
                const factor = iteration / maxIterations;

                data[index] = red * factor;
                data[index + 1] = green * factor;
                data[index + 2] = blue * factor;
            }

            data[index + 3] = 255;
        }
    }

    ctx.putImageData(imageData, 0, 0);

    elementCount = width * height;
}


// ==========================================
// МНОЖЕСТВО ЖЮЛИА
// ==========================================

function drawJulia(depth) {
    const width = canvas.width;
    const height = canvas.height;

    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;

    const cRe = -0.8;
    const cIm = 0.156;

    const scale = Math.min(width, height) / 2.2;

    const maxIterations = depth * 40;

    const color = getFractalColor();

    const red = parseInt(color.slice(1, 3), 16);
    const green = parseInt(color.slice(3, 5), 16);
    const blue = parseInt(color.slice(5, 7), 16);

    for (let py = 0; py < height; py++) {
        for (let px = 0; px < width; px++) {
            let x = (px - width / 2) / scale;
            let y = (height / 2 - py) / scale;

            let iteration = 0;

            while (x * x + y * y <= 4 && iteration < maxIterations) {
                const xtemp = x * x - y * y + cRe;

                y = 2 * x * y + cIm;
                x = xtemp;

                iteration++;
            }

            const index = (py * width + px) * 4;

            if (iteration === maxIterations) {
                data[index] = 0;
                data[index + 1] = 0;
                data[index + 2] = 0;
            } else {
                const factor = iteration / maxIterations;

                data[index] = red * factor;
                data[index + 1] = green * factor;
                data[index + 2] = blue * factor;
            }

            data[index + 3] = 255;
        }
    }

    ctx.putImageData(imageData, 0, 0);

    elementCount = width * height;
}


// ==========================================
// КРИВАЯ ГИЛЬБЕРТА
// ==========================================

function hilbertRotate(n, x, y, rx, ry) {
    if (ry === 0) {
        if (rx === 1) {
            x = n - 1 - x;
            y = n - 1 - y;
        }

        const temp = x;
        x = y;
        y = temp;
    }

    return [x, y];
}


function hilbertPoint(n, d) {
    let x = 0;
    let y = 0;
    let t = d;

    for (let s = 1; s < n; s *= 2) {
        const rx = 1 & Math.floor(t / 2);
        const ry = 1 & (t ^ rx);

        [x, y] = hilbertRotate(s, x, y, rx, ry);

        x += s * rx;
        y += s * ry;

        t = Math.floor(t / 4);
    }

    return [x, y];
}


function drawHilbertCurve(depth) {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    const order = depth;
    const n = Math.pow(2, order);

    const padding = 25;
    const size = Math.min(width, height) - padding * 2;

    ctx.beginPath();

    for (let i = 0; i < n * n; i++) {
        const [x, y] = hilbertPoint(n, i);

        const px = (width - size) / 2 + x / (n - 1) * size;
        const py = (height - size) / 2 + y / (n - 1) * size;

        if (i === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.strokeStyle = getFractalColor();
    ctx.lineWidth = Math.max(1, 3 - depth * 0.15);
    ctx.stroke();

    elementCount = n * n - 1;
}


// ==========================================
// КРИВАЯ ДРАКОНА
// ==========================================

function drawDragon(x1, y1, x2, y2, depth, direction) {
    if (depth === 0) {
        ctx.lineTo(x2, y2);
        elementCount++;
        return;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;

    const mx = (x1 + x2) / 2 - direction * dy / 2;
    const my = (y1 + y2) / 2 + direction * dx / 2;

    drawDragon(x1, y1, mx, my, depth - 1, 1);
    drawDragon(mx, my, x2, y2, depth - 1, -1);
}


function drawDragonCurve(depth) {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    const size = Math.min(width, height) * 0.65;

    const x1 = width / 2 - size / 2;
    const y1 = height / 2;

    const x2 = width / 2 + size / 2;
    const y2 = height / 2;

    ctx.beginPath();
    ctx.moveTo(x1, y1);

    drawDragon(x1, y1, x2, y2, depth, 1);

    ctx.strokeStyle = getFractalColor();
    ctx.lineWidth = 2;
    ctx.stroke();
}


// ==========================================
// КРИВАЯ ЛЕВИ
// ==========================================

function buildLevy(x1, y1, x2, y2, depth, points) {
    if (depth === 0) {
        points.push({ x: x2, y: y2 });
        return;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;

    const mx = (x1 + x2) / 2 - dy / 2;
    const my = (y1 + y2) / 2 + dx / 2;

    buildLevy(x1, y1, mx, my, depth - 1, points);
    buildLevy(mx, my, x2, y2, depth - 1, points);
}


function drawLevyCurve(depth) {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    const points = [{ x: 0, y: 0 }];

    buildLevy(0, 0, 1, 0, depth, points);

    const minX = Math.min(...points.map(p => p.x));
    const maxX = Math.max(...points.map(p => p.x));

    const minY = Math.min(...points.map(p => p.y));
    const maxY = Math.max(...points.map(p => p.y));

    const padding = 30;

    const scale = Math.min(
        (width - padding * 2) / (maxX - minX),
        (height - padding * 2) / (maxY - minY)
    );

    const offsetX = (width - (maxX - minX) * scale) / 2;
    const offsetY = (height - (maxY - minY) * scale) / 2;

    ctx.beginPath();

    points.forEach((point, index) => {
        const x = offsetX + (point.x - minX) * scale;
        const y = height - offsetY - (point.y - minY) * scale;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.strokeStyle = getFractalColor();
    ctx.lineWidth = 2;
    ctx.stroke();

    elementCount = points.length - 1;
}


// ==========================================
// ПОСТРОЕНИЕ ВЫБРАННОГО ФРАКТАЛА
// ==========================================

function generateFractal() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (width <= 0 || height <= 0) return;

    clearCanvas();

    const type = fractalType.value;
    const depth = Number(depthInput.value);

    elementCount = 0;

    if (type === "sierpinski") {
        drawSierpinskiTriangle(depth);
    }

    if (type === "koch") {
        drawKoch(depth);
    }

    if (type === "tree") {
        drawPythagorasTree(depth);
    }

    if (type === "mandelbrot") {
        drawMandelbrot(depth);
    }

    if (type === "julia") {
        drawJulia(depth);
    }

    if (type === "hilbert") {
        drawHilbertCurve(depth);
    }

    if (type === "dragon") {
        drawDragonCurve(depth);
    }

    if (type === "levy") {
        drawLevyCurve(depth);
    }

    updateInformation();
}


// ==========================================
// ОБНОВЛЕНИЕ ИНФОРМАЦИИ
// ==========================================

function updateInformation() {
    const type = fractalType.value;
    const depth = Number(depthInput.value);

    const info = fractalInfo[type];

    fractalName.textContent = info.name;
    infoType.textContent = info.shortName;
    infoDepth.textContent = depth;
    infoElements.textContent = elementCount.toLocaleString("ru-RU");

    fractalDescription.textContent = info.description;
}


// ==========================================
// ОБНОВЛЕНИЕ ЭЛЕМЕНТОВ УПРАВЛЕНИЯ
// ==========================================

function updateControls() {
    const type = fractalType.value;

    angleGroup.style.display = type === "tree" ? "block" : "none";

    depthValue.textContent = depthInput.value;
    angleValue.textContent = angleInput.value;
}


// ==========================================
// СБРОС НАСТРОЕК
// ==========================================

function resetSettings() {
    fractalType.value = "sierpinski";
    depthInput.value = 4;
    colorInput.value = "#2864ff";
    angleInput.value = 45;

    updateControls();
    generateFractal();
}


// ==========================================
// СОХРАНЕНИЕ ИЗОБРАЖЕНИЯ
// ==========================================

function downloadFractal() {
    const link = document.createElement("a");

    link.download = "fractal.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
}


// ==========================================
// ОБРАБОТЧИКИ СОБЫТИЙ
// ==========================================

fractalType.addEventListener("change", () => {
    updateControls();
    generateFractal();
});


depthInput.addEventListener("input", () => {
    depthValue.textContent = depthInput.value;
    generateFractal();
});


colorInput.addEventListener("input", generateFractal);


angleInput.addEventListener("input", () => {
    angleValue.textContent = angleInput.value;
    generateFractal();
});

resetButton.addEventListener("click", resetSettings);

downloadButton.addEventListener("click", downloadFractal);


// ==========================================
// ИЗМЕНЕНИЕ РАЗМЕРА CANVAS
// ==========================================

const canvasContainer = document.getElementById("canvas-container");

const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
});

resizeObserver.observe(canvasContainer);

window.addEventListener("resize", resizeCanvas);


// ==========================================
// ДВИЖЕНИЕ СИНЕГО СВЕЧЕНИЯ
// ==========================================

const circle = document.querySelector(".glow-circle");

function moveCircle() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const x = Math.random() * (width - 300) + 150;
    const y = Math.random() * (height - 300) + 150;

    circle.style.left = x + 'px';
    circle.style.top = y + 'px';

    setTimeout(moveCircle, 3000);
}


// ==========================================
// ЗАПУСК
// ==========================================

updateControls();
resizeCanvas();
moveCircle();