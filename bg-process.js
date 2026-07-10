const sharp = require('sharp');
const path = require('path');

const src = 'D:/简历照片/个人照片/IMG_20260611_215738.jpg';
const jpgOut = path.join(__dirname, 'images/experience-bg.jpg');
const webpOut = path.join(__dirname, 'images-webp/experience-bg.webp');

const MAX_W = 1920;

// Overlay: dark gradient so text remains readable
const overlay = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="' + MAX_W + '" height="1080">' +
  '<rect width="100%" height="100%" fill="rgba(10,10,10,0.55)"/>' +
  '</svg>'
);

Promise.all([
  sharp(src)
    .resize(MAX_W, 1080, { fit: 'cover', position: 'center' })
    .composite([{ input: overlay, blend: 'over' }])
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(jpgOut),
  sharp(src)
    .resize(MAX_W, 1080, { fit: 'cover', position: 'center' })
    .composite([{ input: overlay, blend: 'over' }])
    .webp({ quality: 80 })
    .toFile(webpOut)
]).then(([jpg, webp]) => {
  console.log('JPG:', (jpg.size/1024).toFixed(1) + 'KB, ' + jpg.width + 'x' + jpg.height);
  console.log('WebP:', (webp.size/1024).toFixed(1) + 'KB, ' + webp.width + 'x' + webp.height);
}).catch(e => { console.error('ERROR:', e.message); process.exit(1); });
