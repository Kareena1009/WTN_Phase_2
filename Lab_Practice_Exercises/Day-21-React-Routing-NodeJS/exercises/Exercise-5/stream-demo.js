const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'sample-students.txt');
const dest = path.join(__dirname, 'copied-students.txt');

fs.writeFileSync(src, 'Aarav Sharma | 88.5\nPriya Nair | 92.0\nAnanya Iyer | 95.5\n');

const readStream = fs.createReadStream(src, { encoding: 'utf8', highWaterMark: 32 });
const writeStream = fs.createWriteStream(dest);

readStream.on('data', (chunk) => {
  console.log('Stream chunk:', JSON.stringify(chunk));
});
readStream.on('end', () => {
  console.log('Stream copy complete -> copied-students.txt');
});

readStream.pipe(writeStream);
