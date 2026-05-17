const fs = require('fs');
const path = require('path');

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/transition=\{\{ duration: 1, delay: 0\.2 \}\}/g, 'transition={{ duration: 0.4, delay: 0.1 }}');
  content = content.replace(/transition=\{\{ duration: 1, delay: 0\.4 \}\}/g, 'transition={{ duration: 0.4, delay: 0.15 }}');
  content = content.replace(/transition=\{\{ duration: 1, delay: 0\.6 \}\}/g, 'transition={{ duration: 0.4, delay: 0.2 }}');
  
  content = content.replace(/transition=\{\{ duration: 0\.8 \}\}/g, 'transition={{ duration: 0.4 }}');
  content = content.replace(/transition=\{\{ duration: 0\.8, delay: 0\.2 \}\}/g, 'transition={{ duration: 0.4, delay: 0.1 }}');
  content = content.replace(/transition=\{\{ duration: 0\.8, delay: 0\.3 \}\}/g, 'transition={{ duration: 0.4, delay: 0.15 }}');
  
  content = content.replace(/transition=\{\{ duration: 0\.5, delay: index \* 0\.1 \}\}/g, 'transition={{ duration: 0.4, delay: index * 0.05 }}');
  content = content.replace(/transition=\{\{ duration: 0\.6, delay: index \* 0\.1 \}\}/g, 'transition={{ duration: 0.4, delay: index * 0.05 }}');
  content = content.replace(/transition=\{\{ delay: index \* 0\.1 \}\}/g, 'transition={{ duration: 0.4, delay: index * 0.05 }}');
  
  content = content.replace(/transition=\{\{ delay: 0\.1 \}\}/g, 'transition={{ duration: 0.4, delay: 0.05 }}');
  content = content.replace(/transition=\{\{ delay: 0\.2 \}\}/g, 'transition={{ duration: 0.4, delay: 0.1 }}');
  content = content.replace(/transition=\{\{ delay: 0\.3 \}\}/g, 'transition={{ duration: 0.4, delay: 0.15 }}');

  fs.writeFileSync(filePath, content, 'utf8');
}
console.log('Transitions updated.');
