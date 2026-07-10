const sharp = require('sharp');
const path = require('path');

const src = 'D:/简历照片/工作照/新建文件夹/mmexport1733985942169.jpg';
const jpgOut = path.join(__dirname, 'images/work-photo.jpg');
const webpOut = path.join(__dirname, 'images-webp/work-photo.webp');

const MAX_W = 1400;

Promise.all([
  sharp(src).resize(MAX_W, null, { withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(jpgOut),
  sharp(src).resize(MAX_W, null, { withoutEnlargement: true }).webp({ quality: 82 }).toFile(webpOut)
]).then(([jpg, webp]) => {
  console.log('JPG:', (jpg.size/1024).toFixed(1) + 'KB, ' + jpg.width + 'x' + jpg.height);
  console.log('WebP:', (webp.size/1024).toFixed(1) + 'KB, ' + webp.width + 'x' + webp.height);
}).catch(e => { console.error('ERROR:', e.message); process.exit(1); });
