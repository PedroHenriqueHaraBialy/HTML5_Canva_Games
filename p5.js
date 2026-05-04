let targetX, targetY;
let speedX = 3;
let speedY = 4;
let targetSize = 100;

let bg;
let score = 0;
let highScore = 0;
let lastCheckTime = 0;

let estado = 0; // 0 = Menu, 1 = Jogo

function preload() {
  bg = loadImage('images.jpeg'); 
}

function setup() {
  createCanvas(650, 450);  
  targetX = width / 2;
  targetY = height / 2;
}

function draw() {
  image(bg, 0, 0, width, height); 
  background(0, 150); // Fundo mais escuro

  if (estado === 0) {
    desenharMenu();
  } else if (estado === 1) {
    executarJogo();
  }
}

function desenharMenu() {
  textAlign(CENTER, CENTER);
  
  // Título
  fill(255);
  textSize(30);
  text("MANTENHA O MOUSE NO CÍRCULO", width / 2, height / 2 - 60);
  
  // Botão Iniciar
  fill(0, 255, 100);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 20, 200, 60, 10);
  
  // Texto do Botão
  fill(0);
  textSize(20);
  text("INICIAR JOGO", width / 2, height / 2 + 20);
}

function executarJogo() {
  // MOVIMENTO DO CÍRCULO
  targetX += speedX;
  targetY += speedY;

  if (targetX > width - targetSize/2 || targetX < targetSize/2) speedX *= -1;
  if (targetY > height - targetSize/2 || targetY < targetSize/2) speedY *= -1;

  // VERIFICAÇÃO DO MOUSE
  let d = dist(mouseX, mouseY, targetX, targetY);
  
  if (d < targetSize / 2) {
    fill(0, 255, 100); 
    if (millis() - lastCheckTime >= 500) {
      score += 100;
      lastCheckTime = millis();
    }
  } else {
    fill(255, 50, 50); 
    score = 0; 
    lastCheckTime = millis();
  }

  if (score > highScore) highScore = score;

  noStroke();
  ellipse(targetX, targetY, targetSize);

  // INTERFACE (UI)
  fill(255);
  textAlign(RIGHT, TOP);
  textSize(22);
  text("SCORE: " + score, width - 20, 20);
  fill(255, 200, 0); 
  textSize(16);
  text("BEST: " + highScore, width - 20, 50);
}

function mousePressed() {
  // Se estiver no menu e clicar na área do botão
  if (estado === 0) {
    // Verifica se o clique está dentro do retângulo central (200x60)
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && 
        mouseY > height/2 - 10 && mouseY < height/2 + 50) {
      estado = 1; // Começa o jogo
      score = 0; // Reseta o score ao iniciar
    }
  }
}