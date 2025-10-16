const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Path to your original logo
const input = path.join(__dirname, 'assets', 'logo.png');

// Output folder (android mipmap directories)
const outputFolder = path.join(
  __dirname,
  'android',
  'app',
  'src',
  'main',
  'res',
);

// Sizes for Android launcher icons
const sizes = {
  'mipmap-mdpi': 48,
  'mipmap-hdpi': 72,
  'mipmap-xhdpi': 96,
  'mipmap-xxhdpi': 144,
  'mipmap-xxxhdpi': 192,
};

//
const output = path.join(__dirname, 'assets', 'playstore-icon.png');

// Generate Play Store icon (512x512)
sharp(input)
  .resize(512, 512)
  .toFile(output)
  .then(() => console.log('Play Store icon generated at:', output))
  .catch(err => console.error('Error:', err));

(async () => {
  for (const [folder, size] of Object.entries(sizes)) {
    const folderPath = path.join(outputFolder, folder);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    await sharp(input)
      .resize(size, size)
      .toFile(path.join(folderPath, 'ic_launcher.png'));
    await sharp(input)
      .resize(size, size)
      .toFile(path.join(folderPath, 'ic_launcher_round.png')); // optional round icon
    console.log(`Generated ${folder} - ${size}x${size}`);
  }
})();
