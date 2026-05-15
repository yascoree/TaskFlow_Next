const fs = require('fs');
const path = require('path');

console.log('Setting up project directories...');

const dirs = [
  'app/api/projects',
  'app/api/projects/[id]',
  'app/components',
];

const baseDir = process.cwd();
console.log('Base directory:', baseDir);

dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  try {
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`✓ Created: ${fullPath}`);
    } else {
      console.log(`✓ Already exists: ${fullPath}`);
    }
  } catch (error) {
    console.error(`✗ Failed to create ${fullPath}:`, error.message);
  }
});

console.log('Setup complete!');

