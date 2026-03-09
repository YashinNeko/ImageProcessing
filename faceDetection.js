// This code is based on the fact that the objectdetect library that was taught in week 17-19. This code intergrates it with the p5.js project.
let detector;

// Set up the face detector using the webcam size
function setupFaceDetection(w, h) {
  detector = new objectdetect.detector(w, h, 1.1, objectdetect.frontalface);
}

// Detect faces
function detectFaces(source) {
  if (!detector) {
    return [];
  }

  // Live webcam source
  if (source.elt) {
    return detector.detect(source.elt);
  }

  if (source.canvas) {
    return detector.detect(source.canvas);
  }

  return [];
}

// Draw a box around every detected face
function drawFaceBox(faces, offsetX, offsetY) {
  if (!faces || faces.length === 0) {
    return;
  }

  noFill();
  stroke(255);
  strokeWeight(2);

  for (let i = 0; i < faces.length; i++) {
    let x = faces[i][0];
    let y = faces[i][1];
    let w = faces[i][2];
    let h = faces[i][3];

    rect(offsetX + x, offsetY + y, w, h);
  }
}

function getFirstFaceCrop(img, faces) {
  if (!faces || faces.length === 0) {
    return null;
  }

  let x = floor(faces[0][0]);
  let y = floor(faces[0][1]);
  let w = floor(faces[0][2]);
  let h = floor(faces[0][3]);
  
  x = constrain(x, 0, img.width - 1);
  y = constrain(y, 0, img.height - 1);
  w = constrain(w, 1, img.width - x);
  h = constrain(h, 1, img.height - y);

  return img.get(x, y, w, h);
}