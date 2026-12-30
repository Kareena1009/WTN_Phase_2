const fs = require('fs/promises');
const path = require('path');

async function run() {
  const filePath = path.join(__dirname, 'students-output.txt');
  await fs.writeFile(filePath, '1,Aarav Sharma,Computer Science,88.5\n', 'utf8');
  await fs.appendFile(filePath, '2,Priya Nair,Electronics,92.0\n', 'utf8');
  const content = await fs.readFile(filePath, 'utf8');
  console.log('File Contents:\n' + content);
}

run().catch(console.error);
