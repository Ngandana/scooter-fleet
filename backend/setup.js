#!/usr/bin/env node
/**
 * Backend Setup Script
 * Creates proper directory structure and files
 */

const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname);
const dirs = [
  'src/config',
  'src/routes',
  'src/models',
  'src/middleware',
  'src/services'
];

console.log('📁 Creating directory structure...\n');

dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✅ Created: ${dir}`);
  }
});

console.log('\n✅ Backend directory structure ready!');
console.log('\nNext steps:');
console.log('1. npm install');
console.log('2. Create your .env file');
console.log('3. npm run dev');
