const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const dirs = ['routes', 'models', 'config', 'middleware', 'services'];

dirs.forEach(dir => {
  const fullPath = path.join(srcDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✅ Created: ${dir}`);
  } else {
    console.log(`✓ Already exists: ${dir}`);
  }
});

console.log('\n✅ Directory structure ready!');
