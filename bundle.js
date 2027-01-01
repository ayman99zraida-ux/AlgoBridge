// Optional standalone export, with no build dependencies.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, 'dist', name), 'utf8');
const logo = 'data:image/svg+xml;base64,' + Buffer.from(read('brand.svg')).toString('base64');
const html = read('index.html')
  .replaceAll('brand.svg', logo)
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read('style.css') + '</style>')
  .replace(/<script defer src="[^"]+"><\/script>/g, '')
  .replace('</body>', () => ['engine','lessons','courses','graphs','study','app'].map(name =>
    '<script>\n' + read(name + '.js') + '\n</script>').join('\n') + '\n</body>');
fs.writeFileSync(path.resolve(process.argv[2] || 'Qantra.html'), html);
