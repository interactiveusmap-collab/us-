const fs = require('fs');
const path = require('path');

const version = '1.0.3'; // Increment version for the hover fix
const rootDir = 'c:/Users/jeffr/Desktop/Codes/Run/US States/us-map';

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const isState = filePath.includes('states');
    const prefix = isState ? '../' : './';

    // Update style.css
    content = content.replace(/href=["'](\.\.?\/|.*)style\.css(\?v=[\d\.]+)?["']/g, `href="${prefix}src/style.css?v=${version}"`);
    
    // Update main.js
    content = content.replace(/src=["'](\.\.?\/|.*)main\.js(\?v=[\d\.]+)?["']/g, `src="${prefix}src/main.js?v=${version}"`);

    fs.writeFileSync(filePath, content);
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file !== 'src' && file !== 'Maps' && file !== 'Flags' && file !== 'Seals') {
                walkDir(fullPath);
            }
        } else if (file.endsWith('.html')) {
            processFile(fullPath);
        }
    });
}

walkDir(rootDir);
console.log('Final deployment sync complete (v1.0.3 applied to all pages in us-map).');
