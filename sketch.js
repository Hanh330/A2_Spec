//COLOR: HSB (Hue - Saturation - Brightness.
//COLOR: h1-h : Hue, s1-s: Saturation, b1-b: Brightness
//COLOR: is commonly visualized as a circle or wheel to represent the 360° range of colors. That's why we have h2. h2: keeping the color stable within in 360 range, the original hue is red.
// POSITION: x, y

let h1, h, s1, s, b1, b, x, y, h2;

// BRUSH SETTINGS: Determines how far the brush "jumps" from the center. High= messy and organic. Low = the line brush will be clean and smooth.
let brushScatter = 50;

// BRUSH SETTINGS: colDynamic = Color Dynamic like in PS. Its gonna tweak your color a bit. I set it 2, so everytime the color will be change or else its gonna stay the same value or color.
let colDynamic = 2;

// BRUSH SETTINGS: Opa + colDyanmic = layering color to create watercolor effect.

//BRUSHSETTINGS: Opa= Opacity. this 5 equals to 2% opacity in PS. 5 to the range of 255. This creates blend color effect.
let Opa = 5;

//COLOR: colorlimit. Imagine u only choose a range on a gamut. It works like a color pallete.

let colorlimit;

//GRID: this works like inDesign.
let collums = 12;
let rows = 8;
let margin = 80;
let colW, rowH;
// Decompose font.
let alphabet = {}; // alphabet
let font;
let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789., "; 
let myImg;

let fontMain; //  font Rodchenko
let fontSmall; // font Impact Label

let paperBG; // Protect that gritty bg


function preload() {
  fontMain = loadFont("Rodchenko W08 Bold.ttf");
  fontSmall = loadFont("Impact Label Reversed.ttf");
  myImg = loadImage("asset_03.png");
  myImgPeople = loadImage("asset 2.png");
  mySound = loadSound('heartbeat.wav');
}
function drawGrid() {
  // BLACK FRAME 
  fill(0, 0, 0); 
  noStroke();

  let fH = margin; // (Top/Bottom)


  // (Top)
  rect(0, 0, width, fH);
  // (Bottom)
  rect(0, height - fH, width, fH);

  //GRID LINE: This loop draws the actual grid lines on the screen. It calculates the position of each cell based on the margins and column/row sizes, then draws an empty rectangle.
  //TURNOFF GRID
  stroke(0, 0, 0, 50);
  strokeWeight(0);
  noFill();
  for (let i = 0; i < collums; i++) {
    for (let j = 0; j < rows; j++) {
      let posX = margin + i * colW;
      let posY = margin + j * rowH;
      rect(posX, posY, colW, rowH);
    }
  }
}

function setup() {
  createCanvas(1920, 1080);
  colorMode(HSB, 360, 100, 100, 255);
  

  // BUFFER : improving performance and allowing for easier layering.
  paperBG = createGraphics(1920, 1080);
  paperBG.colorMode(HSB, 360, 100, 100, 255);
  paperBG.noStroke();
  noStroke();
  colorlimit = 20;
  dipBrush();
  numb = (width * height) / 100;


  paperBG.background(h1, s1 + 100, b1 - 20);
  fillBackground(paperBG); 
  dipBrush();
  numb = (width * height) / 250;
  fillBackground(paperBG);
  paperTexture(paperBG);
  colW = (width - margin * 2) / collums;
  rowH = (height - margin * 2) / rows;

  createAlphabet();
}

function draw() {
  image(paperBG, 0, 0);

  let target2X = margin + colW * 10.5;
  let target2Y = margin + rowH * 6;
  let squeezeH = rowH * 6;
  let squeezeW = colW * 5;

  for (let i = 1; i <= 6; i++) {
    drawSqueezedGritHalftone(
      target2X,
      target2Y,
      (squeezeW / 6) * i,
      (squeezeH / 6) * i
    );
  }
  drawGrid();
  // circle 1
  let target1X = margin + colW * 3;
  let target1Y = margin + rowH * 4;
  // Tweaking circle 1
  let sizeTarget1 = 100;
  for (let i = 1; i <= 6; i++) {
    drawGritHalftone(target1X, target1Y, i * sizeTarget1);
  }

  push();
  // figure img
  // center screen
  translate(width / 2, height / 2);
  // TWEAK SIZE
  let tiLe = 1.1;
  scale(tiLe);
  // TWEAK POSITION
  if (myImg) {
    image(myImg, -1120, -500, width, height);
  }
  pop();
//People img
  push();
  translate(width / 2, height / 2);
  let zoom = 0.4;
  scale(zoom);
  if (myImgPeople) {
    image(myImgPeople, 520, 500, width, height);
  }
  pop();
  push();
  
  //TWEAK overall typo size

  scale(0.95);
  translate(100, 30);
  
  //SPEAK UP
  let charW = colW;
  let charH = rowH;
  let spacing = charW * 1; 
  let speakX = margin + colW * 7;
  let speakY = margin + rowH * 0;
  drawType("SPEAK", speakX, speakY, charW, charH, spacing);
  let upX = margin + colW * 10;
  let upY = margin + rowH * 1;
  drawType("UP", upX, upY, charW, charH, spacing);
  charW = colW * 1;
  charH = rowH * 1; 
  spacing = charW * 1; 
  let againstX = margin + colW * 5;
  let againstY = margin + rowH * 2;
  
  //AGAINST
  drawType("AGAINST", againstX, againstY, charW, charH, spacing);
  let UnderX = margin + colW * 5;
  let UnderY = margin + rowH * 3;
  
  //UNDER
  drawType("UNDER-", UnderX, UnderY, charW, charH, spacing);

  let ValuaX = margin + colW * 5;
  let ValuaY = margin + rowH * 4;
  
  //VALUA
  drawType("VALUA-", ValuaX, ValuaY, charW, charH, spacing);
  let TionX = margin + colW * 5;
  let TionY = margin + rowH * 5;
  
  //TION
  drawType("TION", TionX, TionY, charW, charH, spacing);

  pop();

  // COMRADES
  push();
  textFont(fontSmall); // font Impact Label Reversed
  textSize(22); // size 
  fill(0, 0, 100, 200); 
  noStroke(); 
  textAlign(LEFT, TOP);

  let startX = margin + colW * 6.5;
  let startY = margin + rowH * 1; 
  let textGap = 22; 
  
  
// Loop to draw multiple lines; i < 15 creates 15 repetitions of the COMRADES! text.
  for (let i = 0; i < 15; i++) {
    text(
      "COMRADES! COMRADES! COMRADES! COMRADES!",
      startX,
      startY + i * textGap
    );
  }
  pop();

  //QUOTE
  push();
  textFont(fontSmall); 
  textSize(25); 
  fill(0, 0, 100); 
  noStroke();
  textAlign(LEFT, TOP);

  let qX = margin + colW * 5.5;
  let qY = margin + rowH * 6.2;

  text("THERE IS NO TRUE SOCIAL REVOLUTION", qX, qY);
  text("WITHOUT THE LIBERATION OF WOMEN", qX, qY + 28);
  pop();

  // OMRADES UNDER QUOTE
  push();
  textFont(fontSmall);
  textSize(22);
  fill(0, 0, 100, 200);
  let cX = qX;
  let cY = qY + 80; 
  for (let i = 0; i < 6; i++) {
    text("COMRADES! COMRADES! COMRADES!", cX, cY + i * 20);
  }
  pop();  
}

function dipBrush() {
  // Force Hue to 0: Achieving pure red (the center of the 355-5 range).
  h1 = h = 0;

  // Max Saturation & Brightness
  s1 = s = random(95, 100);
  sMax = 100;
  sMin = 90; // dont let the color goes to white

  b1 = b = random(90, 100);
  bMax = 100;
  bMin = 80; // Color limit

  x = random(width);
  y = random(height);

  // Lock color
  hMax = 5;
  hMin = 355;
}
function fillBackground(target) {
  // Randomizes brush scatter and forces colors to stay within an intense red range.
  for (let i = 0; i < numb; i++) {
    x = x + random(-brushScatter, brushScatter);
    y = y + random(-brushScatter, brushScatter);
    h = h1 + random(-colDynamic * 5, colDynamic * 5);
    s = s + random(-colDynamic * 2, colDynamic * 2);
    b = b + random(-colDynamic * 2, colDynamic * 2);
    if (h > 360) h -= 360;
    if (h < 0) h += 360;
    if (h > 20 && h < 340) {
      h = 0;
    }
    h2 = h;
    if (x < 0) {
      x = width;
    } else if (x > width) {
      x = 0;
    }
    if (y < 0) {
      y = height;
    } else if (y > height) {
      y = 0;
    }

// Every few strokes, I force the color to a dirty black/brown to add grit.
// 15% chance to trigger dirty black patches.
// Using target allows drawing onto an off-screen buffer.
    let isDirty = random(1) > 0.85; 

    if (isDirty) {
      target.fill(0, 0, random(0, 5), 20); // super black/ blackest day on earth
    } else {
      // Redish 
      h2 = h;
      if (h > 360) {
        h2 = h - 360;
      } else if (h < 0) {
        h2 = h + 360;
      }

      if (s > sMax) s = sMax;
      if (s < sMin) s = sMin;
      if (b > bMax) b = bMax;
      if (b < bMin) b = bMin;

     target.fill(h2, s, b, 5); // Tweak opacity bro
    }

// must use target to ensure they are rendered to the paperBG layer.
    target.push();
    target.translate(x, y);
    target.rotate(random(PI * 2));
// distorted brush shape
    target.beginShape();
    for (let m = 0; m < PI * 1.5; m += 1) {
      // Làm bán kính r biến thiên mạnh hơn để nhát cọ trông "rách" hơn
      let r = random(20, 80);
      let x1 = cos(m) * r;
      let y2 = sin(m) * r;
      target.vertex(x1, y2);
    }
    target.endShape(CLOSE);
    target.pop();
  }
}

function paperTexture(target) {
  let texPg = createGraphics(width, height);
  texPg.noSmooth();
  texPg.colorMode(HSB, 360, 100, 100, 255);

  // fiber drawing
  // using curve/ gritty effect
  let textureNum = (width * height) / 100; // blurring bg
  for (let i = 0; i < textureNum; i++) {
  // pale grey/brown with extremely low opacity (alpha 5-8) for a subtle effect.
    texPg.stroke(random(20, 40), random(5, 15), random(40, 60), random(3, 8));    
    let x = random(width);
    let y = random(height);   
    texPg.push();
    texPg.translate(x, y);
    texPg.rotate(random(PI * 2));   
    texPg.strokeWeight(random(0.5, 1.5));
    texPg.noFill();
    texPg.curve(
      random(50, 200), 0, 0, 
      random(-30, 30), random(-30, 30), 
      random(50, 100), random(50, 100), random(50, 200)
    );
    texPg.pop();
  }

  // Stains generate
  let stainNum = 50; 
  for (let i = 0; i < stainNum; i++) {
    let x = random(width);
    let y = random(height);
    let r = random(100, 400);
    texPg.noStroke();
    texPg.fill(random(0, 30), random(10, 30), random(10, 20), 5);
    texPg.ellipse(x, y, r, r);
  }

  // Multiply blend modes
  target.push();
  // idk printing effect 
  target.blendMode(MULTIPLY);
  target.image(texPg, 0, 0);
  target.pop();
}
function mousePressed() {
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    let fs = fullscreen();
    fullscreen(!fs);
  }
}
function createAlphabet() {
  
  // Rendering each letter into its own graphics layer
  for (let char of chars) {
    let pg = createGraphics(200, 260);
    pg.pixelDensity(1); 
    pg.noSmooth();
    pg.colorMode(HSB, 360, 100, 100, 255);
    pg.textFont(fontMain);
    pg.textAlign(CENTER, TOP);

    pg.textSize(350);
    pg.fill(0, 0, 100);
    pg.stroke(0, 0, 100);
    pg.strokeWeight(20);
    pg.strokeJoin(MITER);
    pg.drawingContext.miterLimit = 1.5;

    pg.text(char, pg.width / 2, -50);

// avoid infinite loops
    pg.loadPixels();
    let pix = pg.pixels;
    let w = pg.width;
    
  // Loops through pixels to apply a noisy, glitchy text.
    for (let i = 0; i < pix.length; i += 4) {
      let r = pix[i]; 
      let currentY = Math.floor((i / 4) / w); 
      let rowNoise = (currentY % 2) * 15; 
      let thresholdY = 140 + rowNoise;
      if (r > thresholdY) {
        pix[i] = pix[i+1] = pix[i+2] = pix[i+3] = 255; 
      } else {
        pix[i+3] = 0; 
      }
    }
    pg.updatePixels();

    // cutting/ slicing my typo into pieces
    let cutX = pg.width / 2;
    let gap = 5;
    let leftPart = pg.get(0, 0, cutX - gap / 2, pg.height);
    let rightPart = pg.get(cutX + gap / 2, 0, cutX - gap / 2, pg.height);
    pg.clear(); 
    // tweak left and right
    pg.image(leftPart, 0, -6);
    pg.image(rightPart, cutX + gap / 2, 6);
    alphabet[char] = pg; 
  }
}
function drawType(str, x, y, w, h, spacing) {
  push();
  translate(x, y);
  
  
  // Sets the pixel resolution and slice offset to create a fragmented.
  let pixel_size = 2;
  let sliceOffsetRange = 0.3;


  for (let n = 0; n < str.length; n++) {
    let char = str[n];
    let pg = alphabet[char];
    

    if (pg) {
      push();
      //JITTER/ WIGGLE JASON DERULO TYPO
      let jitterX = random(-1, 1);
      let jitterY = random(-1, 1);
      let jitterRotation = random(-0.02, 0.02);

// subtle moving text
      translate(n * spacing + jitterX, jitterY);
      rotate(jitterRotation);

      pg.loadPixels();
// Pixel scan
      for (let px = 0; px < pg.width; px += pixel_size) {
        let base_drawX = map(px, 0, pg.width, 0, w);
        let sliceOffset = 0;
        if (floor(px / 10) % 2 == 0) {
          sliceOffset = sliceOffsetRange * 2;
        }
        for (let py = 0; py < pg.height; py += pixel_size) {
          let i = (px + py * pg.width) * 4;
          let alpha = pg.pixels[i + 3];
          if (alpha > 128) {
            let base_drawY = map(py, 0, pg.height, 0, h);
            let drawX = base_drawX + sliceOffset;
            let drawY = base_drawY;
            let drawW = random(1.5, 2.5);
            let drawH = random(1.5, 2.5);

            fill(0, 0, 100); // Trắng (HSB)
            noStroke();
            rect(drawX, drawY, drawW, drawH);
          }
        }
      }
      pop(); 
    }
  }
  pop(); 
}
function drawGritHalftone(cx, cy, r) {
  push();
  translate(cx, cy);

  // animation
  //Use currentR so the hit detection stays perfect with the pulsing beat.
  let pulse = sin(frameCount * 0.05) * 20;
  let currentR = r + pulse; 
// Half Tone circle
  let dotSpacing = 7;
  noStroke();
  for (let x = -currentR; x < currentR; x += dotSpacing) {
    for (let y = -currentR; y < currentR; y += dotSpacing) {
      let d = dist(0, 0, x, y);
      if (d < currentR && d > currentR - 15) {
        fill(0, 0, 100, 100); 
        let dotSize = random(2, 5);
        ellipse(x + random(-1, 1), y + random(-1, 1), dotSize, dotSize);
      }
    }
  }
  pop();
}

function drawSqueezedGritHalftone(cx, cy, w, h) {
  push();
  translate(cx, cy);
  // animation
  let pulse = sin(frameCount * 0.1) * 15;
  let currentW = w + pulse;
  let currentH = h + pulse;
  let dotSpacing = 7;
  noStroke();
  for (let x = -currentW / 2; x < currentW / 2; x += dotSpacing) {
    for (let y = -currentH / 2; y < currentH / 2; y += dotSpacing) {
      let val =
        (x * x) / ((currentW * currentW) / 4) +
        (y * y) / ((currentH * currentH) / 4);
      if (val < 1 && val > 0.85) {
        fill(0, 0, 100, random(100, 100));
        let dotSize = random(2, 5);
        ellipse(x + random(-2, 2), y + random(-2, 2), dotSize, dotSize);
      }
    }
  }
  pop();
}

function keyPressed() {
  if (key === ' ') {
    if (mySound.isLoaded() && !mySound.isPlaying()) {
      mySound.play();
      loop(); 
      console.log("Animation & Sound started");
    } else if (mySound.isPlaying()) {
      mySound.stop();
      noLoop(); 
      console.log("Animation & Sound stopped");
    }
  }
}
// Space
// 
function mousePressed() {
  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
  }

  let fs = fullscreen();
  fullscreen(!fs);
}
