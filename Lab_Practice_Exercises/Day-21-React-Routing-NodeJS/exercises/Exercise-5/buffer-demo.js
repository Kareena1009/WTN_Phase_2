const buf = Buffer.from('Aarav Sharma - Computer Science', 'utf8');
console.log('Buffer bytes:', buf);
console.log('Byte length:', buf.length);
console.log('Decoded string:', buf.toString('utf8'));
console.log('Base64:', buf.toString('base64'));
