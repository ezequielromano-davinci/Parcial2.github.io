let angleX = 0;
let angleY = 0;

let autoRotateSpeed = 0.003;
let dragging = false;
let lastMouseX, lastMouseY;

let textureImg;

function preload() {
  textureImg = loadImage("assets/texture.jpg"); 
}

function setup() {
  let leftWidth = windowWidth * 0.5;
  let leftHeight = windowHeight;

  let canvas = createCanvas(leftWidth, leftHeight, WEBGL);
  canvas.parent("canvas-container");
}

function windowResized() {
  resizeCanvas(windowWidth * 0.5, windowHeight);
}

function draw() {
  background(10, 10, 30);

  // ============================
  // RESPLANDOR DETRÁS DE LA ESFERA
  // ============================
  push();
  noStroke();
  // Glow: esfera grande, semitransparente y difusa
  fill(255, 212, 59, 50); // amarillo cálido, baja opacidad
  let glowSize = min(width, height) * 1.2; 
  sphere(glowSize, 50, 50);
  pop();

  // ============================
  // ROTACIÓN DE LA ESFERA
  // ============================
  if (!dragging) {
    angleY += autoRotateSpeed;
    angleX += autoRotateSpeed * 0.4;
  }

  rotateX(angleX);
  rotateY(angleY);

  // Esfera principal
  let sphereSize = min(width, height) * 0.9; 
  let radius = sphereSize / 2;

  texture(textureImg);
  noStroke();
  sphere(radius, 60, 60);
}

// ============================
//   INTERACCIÓN DE MOUSE
// ============================

function mousePressed() {
  if (mouseInside()) {
    dragging = true;
    lastMouseX = mouseX;
    lastMouseY = mouseY;
  }
}

function mouseReleased() {
  dragging = false;
}

function mouseDragged() {
  if (dragging) {
    let dx = mouseX - lastMouseX;
    let dy = mouseY - lastMouseY;

    angleY += dx * 0.01;
    angleX += dy * 0.01;

    lastMouseX = mouseX;
    lastMouseY = mouseY;
  }
}

function mouseInside() {
  return mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height;
}
