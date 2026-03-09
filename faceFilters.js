// Convert image to greyscale
function makeFaceGreyscale(faceImg) {
  let out = createImage(faceImg.width, faceImg.height);

  faceImg.loadPixels();
  out.loadPixels();

  // Loop through every pixel 
  for (let y = 0; y < faceImg.height; y++) {
    for (let x = 0; x < faceImg.width; x++) {
      let i = (x + y * faceImg.width) * 4;

      // Get the red, green, blue and alpha values
      let r = faceImg.pixels[i];
      let g = faceImg.pixels[i + 1];
      let b = faceImg.pixels[i + 2];
      let a = faceImg.pixels[i + 3];

      // Calculate greyscale intensity
      let grey = (r + g + b) / 3;

      // Set all colour channels to the greyscale value
      out.pixels[i] = grey;
      out.pixels[i + 1] = grey;
      out.pixels[i + 2] = grey;
      out.pixels[i + 3] = a;
    }
  }

  out.updatePixels();
  return out;
}


// Flip horizontally
function makeFaceFlipped(faceImg) {
  let out = createImage(faceImg.width, faceImg.height);

  faceImg.loadPixels();
  out.loadPixels();

  // Loop through every pixel
  for (let y = 0; y < faceImg.height; y++) {
    for (let x = 0; x < faceImg.width; x++) {
      let srcIndex = (x + y * faceImg.width) * 4;

      // Find the mirrored x position
      let flippedX = faceImg.width - x - 1;
      let dstIndex = (flippedX + y * faceImg.width) * 4;

      // Copy the pixel to its flipped position
      out.pixels[dstIndex] = faceImg.pixels[srcIndex];
      out.pixels[dstIndex + 1] = faceImg.pixels[srcIndex + 1];
      out.pixels[dstIndex + 2] = faceImg.pixels[srcIndex + 2];
      out.pixels[dstIndex + 3] = faceImg.pixels[srcIndex + 3];
    }
  }

  out.updatePixels();
  return out;
}


// Pixelate image
function makeFacePixelated(faceImg) {

  // Convert the face to greyscale
  let greyFace = makeFaceGreyscale(faceImg);
  let blockSize = 5;

  greyFace.loadPixels();

  // Create a new layer to draw the circles
  let g = createGraphics(faceImg.width, faceImg.height);
  g.background(220);
  g.noStroke();

  // Loop through the image in 5x5 blocks
  for (let by = 0; by < greyFace.height; by += blockSize) {
    for (let bx = 0; bx < greyFace.width; bx += blockSize) {
      let sum = 0;
      let count = 0;

      // Loop through the pixels inside the current block
      for (let y = by; y < by + blockSize && y < greyFace.height; y++) {
        for (let x = bx; x < bx + blockSize && x < greyFace.width; x++) {
          let i = (x + y * greyFace.width) * 4;

          // Use the greyscale intensity value
          let intensity = greyFace.pixels[i];
          sum += intensity;
          count++;
        }
      }

      // Calculate the average intensity
      let avgIntensity = count > 0 ? sum / count : 0;

      // Adjust block size
      let actualBlockWidth = min(blockSize, greyFace.width - bx);
      let actualBlockHeight = min(blockSize, greyFace.height - by);

      // Find the centre
      let cx = bx + actualBlockWidth / 2;
      let cy = by + actualBlockHeight / 2;
      let diameter = min(actualBlockWidth, actualBlockHeight);

      // Draw circle 
      g.fill(avgIntensity);
      g.circle(cx, cy, diameter);
    }
  }

  return g.get();
}


// Apply one of the face filters 
function applyFaceFilterToImage(img, faces, mode) {
  let out = img.get();

  if (!faces || faces.length === 0 || mode === 0) {
    return out;
  }

  // Use the first detected face
  let f = faces[0];
  let x = max(0, floor(f[0]));
  let y = max(0, floor(f[1]));
  let w = min(floor(f[2]), img.width - x);
  let h = min(floor(f[3]), img.height - y);

  // If the face area is invalid
  if (w <= 0 || h <= 0) return out;

  // Crop the face
  let faceCrop = img.get(x, y, w, h);
  let filteredFace = faceCrop;

  // Apply the selected filter
  if (mode === 1) filteredFace = makeFaceGreyscale(faceCrop);
  if (mode === 2) filteredFace = makeFaceFlipped(faceCrop);
  if (mode === 3) filteredFace = makeFacePixelated(faceCrop);

  // Copy the filtered face back 
  out.copy(filteredFace, 0, 0, w, h, x, y, w, h);
  return out;
}