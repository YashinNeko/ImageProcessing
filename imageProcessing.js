// Convert an image to greyscale and reduce brightness by 20%
function makeGreyscaleBrightness(img) {
  let out = createImage(img.width, img.height);

  img.loadPixels();
  out.loadPixels();

  // Loop through every pixel
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      let i = (x + y * img.width) * 4;

      // Extract RGB and alpha values
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let a = img.pixels[i + 3];

      // Calculate greyscale intensity
      let grey = (r + g + b) / 3;

      // Reduce brightness by 20%
      grey = grey * 0.8;

      // Keep values within the valid range
      grey = constrain(grey, 0, 255);

      // Apply greyscale value
      out.pixels[i] = grey;
      out.pixels[i + 1] = grey;
      out.pixels[i + 2] = grey;
      out.pixels[i + 3] = a;
    }
  }

  out.updatePixels();
  return out;
}


// Extract a single RGB channel
function extractChannel(img, channel) {
  let out = createImage(img.width, img.height);

  img.loadPixels();
  out.loadPixels();

  // Loop through every pixel
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      let i = (x + y * img.width) * 4;

      // Extract RGB values
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let a = img.pixels[i + 3];

      // Keep only the selected channel
      out.pixels[i] = (channel === 0) ? r : 0;
      out.pixels[i + 1] = (channel === 1) ? g : 0;
      out.pixels[i + 2] = (channel === 2) ? b : 0;
      out.pixels[i + 3] = a;
    }
  }

  out.updatePixels();
  return out;
}


// Apply thresholding to a selected RGB channel
function thresholdChannel(img, channel, threshold) {
  let out = createImage(img.width, img.height);

  img.loadPixels();
  out.loadPixels();

  // Loop through each pixel
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      let i = (x + y * img.width) * 4;

      // Get the value of the selected channel
      let value = img.pixels[i + channel];

      // Convert to black and white
      let result = value > threshold ? 255 : 0;

      // Apply result
      out.pixels[i] = result;
      out.pixels[i + 1] = result;
      out.pixels[i + 2] = result;
      out.pixels[i + 3] = 255;
    }
  }

  out.updatePixels();
  return out;
}