let rSlider, gSlider, bSlider, hsvSlider, ycbcrSlider;

// Draw in the sliders
function setupSliders() {
  rSlider = createSlider(0, 255, 128);
  gSlider = createSlider(0, 255, 128);
  bSlider = createSlider(0, 255, 128);
  hsvSlider = createSlider(0, 255, 128);
  ycbcrSlider = createSlider(0, 255, 128);

  rSlider.position(20, 445);
  gSlider.position(200, 445);
  bSlider.position(380, 445);

  hsvSlider.position(200, 755);
  ycbcrSlider.position(380, 755);

  rSlider.size(140);
  gSlider.size(140);
  bSlider.size(140);
  hsvSlider.size(140);
  ycbcrSlider.size(140);
}

// Put the text to explain the sliders
function drawSliderLabels() {
  noStroke();
  fill(20);

  text('Red threshold: ' + rSlider.value(), 20, 438);
  text('Green threshold: ' + gSlider.value(), 200, 438);
  text('Blue threshold: ' + bSlider.value(), 380, 438);

  text('HSV V threshold: ' + hsvSlider.value(), 200, 748);
  text('YCbCr Y threshold: ' + ycbcrSlider.value(), 380, 748);
}