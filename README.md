This is a webcam-based image processing application that I created with p5.js. It uses your webcam and allows you to press the s key to take a snapshot of  the camera. When a snapshot has been made, it will be frozen and used in all the grids.
As asked in the brief, the image is resized to 160x120.
The first processing that happenns is conversions from greyscale and reducing brightness by 20%. Thiis is done with pixel arrays. A constraint is applied to make sure that the intensity values of the pixels don't go below 0. 
Red, green andn blue values are also retrieved from the picture. Each coclour channel thenn has thresholds applied with sliders, so the user can see how different parts of the image are separated.
I also implemented HSV and YCbCr conversions as per the colour space conversions pdf. I struggle to understand how these algorithms work still, which was probably the biggest struggle for me when trying to implement it, 
but the references were perfect. I applied my thresholds to  the V value of the HSC and the Y value of theh YCbCr, being Value and Luminance respectively. 
Just like week 17-19, I use the objectdetect frontal face classifier. Once the face is detected, different filters can be applied depending on which key you press. 1 is the greyscale, 2 flips the face, and 3 is the pixelation algorithm.
Another issue I had was  when I would take the snapshot, the camera would still be tracking my face, so the snapshot would move along with it but still be frozen. I then fixed this by storing the detected face position when I took a snapshot.
I was able to complete the main requirements without too much issue. I didn't give myself enough time to further expand my extension, sadly, so I should have begun a week or so earlier. I would have liked to change my particle system to instead be a solar system.
In the extension, I made a particle system that tracked the face. When it is enabled, the particles orbit around the face (like planets). I used trigonometry since that came from the course so I thought it was fitting, 
and I used perlin noise to make the movement of the particles smoother.
