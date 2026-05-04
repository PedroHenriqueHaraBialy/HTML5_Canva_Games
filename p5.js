let targetX, targetY;
let speedX, speedY, targetSize; // Variáveis que mudarão conforme a dificuldade

let bg;
let score = 0;
let highScore = 0;
let lastCheckTime = 0;
let tempoRestante = 30;
let tempoInicial;

let estado = 0; // 0 = Menu, 1 = Jogo, 2 = Game Over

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
  background(0, 150); 

  if (estado === 0) {
    desenharMenu();
  } else if (estado === 1) {
    executarJogo();
    verificarTempo();
  } else if (estado === 2) {
    desenharGameOver();
  }
}

function desenharMenu() {
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  
  // Título
  fill(255);
  textSize(28);
  text("MANTENHA O MOUSE NO CÍRCULO", width / 2, height / 2 - 120);
  
  fill(255, 200, 0);
  textSize(16);
  text("DESAFIO: Você consegue atingir 6.000 pontos?", width / 2, height / 2 - 85);

  textSize(20);
  fill(255);
  text("ESCOLHA A DIFICULDADE:", width / 2, height / 2 - 40);

  // --- BOTÕES ---
  // Fácil
  desenharBotao(width / 2, height / 2 + 10, "FÁCIL", color(0, 255, 100));
  // Médio
  desenharBotao(width / 2, height / 2 + 75, "MÉDIO", color(255, 255, 0));
  // Difícil
  desenharBotao(width / 2, height / 2 + 140, "DIFÍCIL", color(255, 50, 50));
}

// Função auxiliar para desenhar botões repetidos
function desenharBotao(x, y, rotulo, cor) {
  fill(cor);
  rect(x, y, 180, 50, 10);
  fill(0);
  textSize(18);
  text(rotulo, x, y);
}

function executarJogo() {
  targetX += speedX;
  targetY += speedY;
  
  if (targetX > width - targetSize/2 || targetX < targetSize/2) speedX *= -1;
  if (targetY > height - targetSize/2 || targetY < targetSize/2) speedY *= -1;

  let d = dist(mouseX, mouseY, targetX, targetY);
  
  if (d < targetSize / 2) {
    fill(0, 255, 100); 
    if (millis() - lastCheckTime >= 500) {
      score += 100;
      lastCheckTime = millis();
    }
  } else {
    fill(255, 50, 50); 
    // AJUSTE AQUI: Só reseta o score se o tempo ainda não acabou
    if (tempoRestante > 0) {
      score = 0; 
    }
    lastCheckTime = millis();
  }

  if (score > highScore) highScore = score;

  noStroke();
  ellipse(targetX, targetY, targetSize);

  // INTERFACE JOGO (Mantém o resto igual...)
  fill(255);
  textAlign(RIGHT, TOP);
  textSize(22);
  text("SCORE: " + score, width - 20, 20);
  text("BEST: " + highScore, width - 20, 50);
  
  textAlign(LEFT, TOP);
  text("TIME: " + tempoRestante + "s", 20, 20);
}
function verificarTempo() {
  let segundosPassados = int((millis() - tempoInicial) / 1000);
  tempoRestante = 30 - segundosPassados;
  if (tempoRestante <= 0) {
    tempoRestante = 0;
    estado = 2;
  }
}

function desenharGameOver() {
  textAlign(CENTER, CENTER);
  
  // Título de fim de jogo
  fill(255, 50, 50);
  textSize(50);
  text("TEMPO ESGOTADO!", width / 2, height / 2 - 80);
  
  // Mostra a melhor pontuação (Recorde)
  fill(255, 200, 0); // Cor dourada para o recorde
  textSize(30);
  text("MELHOR PONTUAÇÃO: " + highScore, width / 2, height / 2 - 10);
  
  // Mostra quanto você fez nesta última tentativa
  fill(255);
  textSize(20);
  text("Pontuação da rodada: " + score, width / 2, height / 2 + 40);
  
  // Instrução para reiniciar
  fill(200);
  textSize(16);
  text("Clique em qualquer lugar para voltar ao menu", width / 2, height / 2 + 90);
}
function mousePressed() {
  if (estado === 0) {
    // Verificação simplificada dos botões (X fixo, Y muda)
    if (mouseX > width/2 - 90 && mouseX < width/2 + 90) {
      // Botão Fácil
      if (mouseY > height/2 - 15 && mouseY < height/2 + 35) {
        configurarJogo(4, 3, 100);
      }
      // Botão Médio
      else if (mouseY > height/2 + 50 && mouseY < height/2 + 100) {
        configurarJogo(6, 6, 80);
      }
      // Botão Difícil
      else if (mouseY > height/2 + 115 && mouseY < height/2 + 165) {
        configurarJogo(7, 9, 70);
      }
    }
  } else if (estado === 2) {
    estado = 0;
  }
}

// Função para aplicar as configurações e iniciar
function configurarJogo(sx, sy, sz) {
  speedX = sx;
  speedY = sy;
  targetSize = sz;
  estado = 1;
  score = 0;
  tempoRestante = 30;
  tempoInicial = millis();
}
