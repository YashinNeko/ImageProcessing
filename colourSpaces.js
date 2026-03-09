// Convert RGB values to HSV 
function rgbToHSV(r, g, b) {

  // Normalize RGB values
  let rn = r / 255;
  let gn = g / 255;
  let bn = b / 255;

  // Find max and min values
  let maxVal = max(rn, gn, bn);
  let minVal = min(rn, gn, bn);
  let delta = maxVal - minVal;

  let h = 0;
  let s = 0;
  let v = maxVal;

  // Calculate saturation
  if (maxVal !== 0) {
    s = delta / maxVal;
  }

  // Calculate hue 
  if (delta !== 0) {
    if (maxVal === rn) {
      h = 60 * (((gn - bn) / delta) % 6);
    } else if (maxVal === gn) {
      h = 60 * (((bn - rn) / delta) + 2);
    } else {
      h = 60 * (((rn - gn) / delta) + 4);
    }
  }

  // Keep hue positive
  if (h < 0) h += 360;

  // Return HSV values mapped to 0–255 
  return {
    h: map(h, 0, 360, 0, 255),
    s: s * 255,
    v: v * 255
  };
}


// Convert from RGB to HSV - still struggle to understand how these work...
function convertToHSVImage(img) {

  let out = createImage(img.width, img.height);
  img.loadPixels();
  out.loadPixels();

  // Loop through pixels
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      let i = (x + y * img.width) * 4;

      // Get RGB values
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let a = img.pixels[i + 3];

      // Convert to HSV
      let hsv = rgbToHSV(r, g, b);

      // Store HSV values
      out.pixels[i] = hsv.h;
      out.pixels[i + 1] = hsv.s;
      out.pixels[i + 2] = hsv.v;
      out.pixels[i + 3] = a;
    }
  }
  out.updatePixels();
  return out;
}


// Apply thresholding to brightness
function thresholdHSVValue(img, threshold) {

  let out = createImage(img.width, img.height);
  img.loadPixels();
  out.loadPixels();

  // Similar to above
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {

      let i = (x + y * img.width) * 4;
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let hsv = rgbToHSV(r, g, b);
      let result = hsv.v > threshold ? 255 : 0;
      out.pixels[i] = result;
      out.pixels[i + 1] = result;
      out.pixels[i + 2] = result;
      out.pixels[i + 3] = 255;
    }
  }

  out.updatePixels();
  return out;
}


// Convert RGB to YCbCr (With reference from the document provided with the project)
function rgbToYCbCr(r, g, b) {

  // Calculate luminance and chrominance 
  let y = 0.299 * r + 0.587 * g + 0.114 * b;
  let cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
  let cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
  return {
    y: constrain(y, 0, 255),
    cb: constrain(cb, 0, 255),
    cr: constrain(cr, 0, 255)
  };
}


// Convert image from RGB to YCbCr
function convertToYCbCrImage(img) {

  let out = createImage(img.width, img.height);

  img.loadPixels();
  out.loadPixels();

  // Similar to above
  for (let yPos = 0; yPos < img.height; yPos++) {
    for (let x = 0; x < img.width; x++) {

      let i = (x + yPos * img.width) * 4;
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let a = img.pixels[i + 3];
      let ycbcr = rgbToYCbCr(r, g, b);
      out.pixels[i] = ycbcr.y;
      out.pixels[i + 1] = ycbcr.cb;
      out.pixels[i + 2] = ycbcr.cr;
      out.pixels[i + 3] = a;
    }
  }

  out.updatePixels();
  return out;
}


// Apply thresholding to luminance
function thresholdYCbCrY(img, threshold) {

  let out = createImage(img.width, img.height);
  img.loadPixels();
  out.loadPixels();
  for (let yPos = 0; yPos < img.height; yPos++) {
    for (let x = 0; x < img.width; x++) {

      let i = (x + yPos * img.width) * 4;
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let ycbcr = rgbToYCbCr(r, g, b);
      let result = ycbcr.y > threshold ? 255 : 0;
      out.pixels[i] = result;
      out.pixels[i + 1] = result;
      out.pixels[i + 2] = result;
      out.pixels[i + 3] = 255;
    }
  }

  out.updatePixels();
  return out;
}