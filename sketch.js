// This is a webcam-based image processing application that I created with p5.js. It uses your webcam and allows you to press the s key to take a snapshot of  the camera. When a snapshot has been made, it will be frozen and used in all the grids.
// As asked in the brief, the image is resized to 160x120.
// The first processing that happenns is conversions from greyscale and reducing brightness by 20%. Thiis is done with pixel arrays. A constraint is applied to make sure that the intensity values of the pixels don't go below 0. 
// Red, green andn blue values are also retrieved from the picture. Each coclour channel thenn has thresholds applied with sliders, so the user can see how different parts of the image are separated.
// I also implemented HSV and YCbCr conversions as per the colour space conversions pdf. I struggle to understand how these algorithms work still, which was probably the biggest struggle for me when trying to implement it, 
// but the references were perfect. I applied my thresholds to  the V value of the HSC and the Y value of theh YCbCr, being Value and Luminance respectively. 
// Just like week 17-19, I use the objectdetect frontal face classifier. Once the face is detected, different filters can be applied depending on which key you press. 1 is the greyscale, 2 flips the face, and 3 is the pixelation algorithm.
// Another issue I had was  when I would take the snapshot, the camera would still be tracking my face, so the snapshot would move along with it but still be frozen. I then fixed this by storing the detected face position when I took a snapshot.
// I was able to complete the main requirements without too much issue. I didn't give myself enough time to further expand my extension, sadly, so I should have begun a week or so earlier. I would have liked to change my particle system to instead be a solar system.
// In the extension, I made a particle system that tracked the face. When it is enabled, the particles orbit around the face (like planets). I used trigonometry since that came from the course so I thought it was fitting, 
// and I used perlin noise to make the movement of the particles smoother.

let video, snapshot;
let currentFaceMode = 0;
let frozenFaces = [];
let showParticles = false;

const W = 160;
const H = 120;

const grid = {
  webcam:    { x: 20,  y: 20 },
  grey:      { x: 200, y: 20 },

  red:       { x: 20,  y: 170 },
  green:     { x: 200, y: 170 },
  blue:      { x: 380, y: 170 },

  redTh:     { x: 20,  y: 320 },
  greenTh:   { x: 200, y: 320 },
  blueTh:    { x: 380, y: 320 },

  webcam2:   { x: 20,  y: 500 },
  colour1:   { x: 200, y: 500 },
  colour2:   { x: 380, y: 500 },

  face:      { x: 20,  y: 650 },
  colour1Th: { x: 200, y: 650 },
  colour2Th: { x: 380, y: 650 }
};

function setup() {
  createCanvas(560, 840);
  pixelDensity(1);
  textFont('sans-serif', 12);

  video = createCapture(VIDEO);
  video.size(W, H);
  video.hide();

  setupSliders();
  setupFaceDetection(W, H);
  setupParticles(80);
}

function draw() {
  background(245);

  if (!video || !video.elt) {
    fill(0);
    text('Waiting for webcam...', 20, 40);
    return;
  }

  let sourceImg = snapshot ? snapshot : video.get();

  // Row 1
  image(sourceImg, grid.webcam.x, grid.webcam.y, W, H);

  let greyImg = makeGreyscaleBrightness(sourceImg);
  image(greyImg, grid.grey.x, grid.grey.y, W, H);

  // Row 2
  let redImg = extractChannel(sourceImg, 0);
  let greenImg = extractChannel(sourceImg, 1);
  let blueImg = extractChannel(sourceImg, 2);

  image(redImg, grid.red.x, grid.red.y, W, H);
  image(greenImg, grid.green.x, grid.green.y, W, H);
  image(blueImg, grid.blue.x, grid.blue.y, W, H);

  // Row 3
  let redThImg = thresholdChannel(sourceImg, 0, rSlider.value());
  let greenThImg = thresholdChannel(sourceImg, 1, gSlider.value());
  let blueThImg = thresholdChannel(sourceImg, 2, bSlider.value());

  image(redThImg, grid.redTh.x, grid.redTh.y, W, H);
  image(greenThImg, grid.greenTh.x, grid.greenTh.y, W, H);
  image(blueThImg, grid.blueTh.x, grid.blueTh.y, W, H);

  // Row 4
  image(sourceImg, grid.webcam2.x, grid.webcam2.y, W, H);

  let hsvImg = convertToHSVImage(sourceImg);
  let ycbcrImg = convertToYCbCrImage(sourceImg);

  image(hsvImg, grid.colour1.x, grid.colour1.y, W, H);
  image(ycbcrImg, grid.colour2.x, grid.colour2.y, W, H);

  // Row 5
  let faces = snapshot ? frozenFaces : (detectFaces(video) || []);

  let facePanelImg = applyFaceFilterToImage(sourceImg, faces, currentFaceMode);
  image(facePanelImg, grid.face.x, grid.face.y, W, H);

  let hsvThImg = thresholdHSVValue(sourceImg, hsvSlider.value());
  let ycbcrThImg = thresholdYCbCrY(sourceImg, ycbcrSlider.value());

  image(hsvThImg, grid.colour1Th.x, grid.colour1Th.y, W, H);
  image(ycbcrThImg, grid.colour2Th.x, grid.colour2Th.y, W, H);

  // Face box
  drawFaceBox(faces, grid.face.x, grid.face.y);

  // Toggleable extension
  if (showParticles) {
    drawFaceParticles(faces, grid.face.x, grid.face.y);
  }

  drawLabels();
  drawSliderLabels();
  drawNoFaceMessage(faces);
  drawInstructions();
}

// Toggles to activate filters
function keyPressed() {
  if (key === 's' || key === 'S') {
    snapshot = video.get();
    snapshot.resize(W, H);
    frozenFaces = detectFaces(snapshot) || [];
  }

  if (key === 'r' || key === 'R') {
    snapshot = null;
    frozenFaces = [];
  }

  if (key === '0') currentFaceMode = 0;
  if (key === '1') currentFaceMode = 1;
  if (key === '2') currentFaceMode = 2;
  if (key === '3') currentFaceMode = 3;

  if (key === 'e' || key === 'E') {
    showParticles = !showParticles;
  }
}

function drawLabels() {
  noStroke();
  fill(20);

  text('Webcam image', grid.webcam.x, grid.webcam.y - 6);
  text('Greyscale, brightness -20%', grid.grey.x, grid.grey.y - 6);

  text('Red channel', grid.red.x, grid.red.y - 6);
  text('Green channel', grid.green.x, grid.green.y - 6);
  text('Blue channel', grid.blue.x, grid.blue.y - 6);

  text('Threshold red', grid.redTh.x, grid.redTh.y - 6);
  text('Threshold green', grid.greenTh.x, grid.greenTh.y - 6);
  text('Threshold blue', grid.blueTh.x, grid.blueTh.y - 6);

  text('Webcam image (repeat)', grid.webcam2.x, grid.webcam2.y - 6);
  text('Colour space 1: HSV', grid.colour1.x, grid.colour1.y - 6);
  text('Colour space 2: YCbCr', grid.colour2.x, grid.colour2.y - 6);

  text('Detected / filtered face', grid.face.x, grid.face.y - 6);
  text('Threshold from HSV (V)', grid.colour1Th.x, grid.colour1Th.y - 6);
  text('Threshold from YCbCr (Y)', grid.colour2Th.x, grid.colour2Th.y - 6);
}

function drawNoFaceMessage(faces) {
  if (faces && faces.length > 0) return;

  noStroke();
  fill(180, 0, 0);
  text('No face detected', grid.face.x, grid.face.y + H + 16);
}

function drawInstructions() {
  noStroke();
  fill(40);
  text(
    'S = snapshot   R = live webcam   0 = original face   1 = greyscale   2 = flip   3 = pixelate   E = particles on/off',
    20,
    height - 12
  );
}