// Store all particle objects
let particles = [];


// Single particle that orbits the detected face
class FaceParticle {

  constructor() {

    // Random starting angle
    this.angle = random(TWO_PI);

    // Distance from the centre
    this.radius = random(10, 60);

    // Size of the particle
    this.size = random(3, 8);

    // Speed of rotation
    this.speed = random(0.01, 0.04);

    // Offset used for Perlin noise
    this.offset = random(1000);
  }

  // Update particle position based on the face
  update(cx, cy) {

    this.angle += this.speed;
    let noiseRadius = map(noise(this.offset, frameCount * 0.01), 0, 1, -8, 8);
    let r = this.radius + noiseRadius;

    // Implimenting trig like taught in the coursework
    this.x = cx + cos(this.angle) * r;
    this.y = cy + sin(this.angle) * r;
    this.offset += 0.01;
  }

  display() {
    noStroke();
    fill(255, 180); // semi-transparent white
    circle(this.x, this.y, this.size);
  }
}


// Create a set number of particles
function setupParticles(count) {
 
    particles = [];
    for (let i = 0; i < count; i++) {
    particles.push(new FaceParticle());
  }
}

function drawFaceParticles(faces, panelX, panelY) {

  if (!faces || faces.length === 0) return;

  // Use the first detected face (The face tracking very often suddenly detects ghost faces)
  let f = faces[0];

  // Calculate the centre of the face
  let cx = panelX + f[0] + f[2] / 2;
  let cy = panelY + f[1] + f[3] / 2;
  for (let p of particles) {
    p.update(cx, cy);
    p.display();
  }
}