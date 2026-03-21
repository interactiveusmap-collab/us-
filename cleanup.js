const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/jeffr/Desktop/Codes/Run/US States/Optimized/states';
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (file.endsWith('.html')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Fix styles
        content = content.replace(/href=\"\.\.\/style\.css\"/g, 'href="../src/style.css"');
        
        // Correct script references
        content = content.replace(/<script src=\"\.\.\/nav\.js\"><\/script>/g, '<script src="../src/main.js"></script>');
        content = content.replace(/<script src=\"\.\.\/footer\.js\"><\/script>/g, '');
        content = content.replace(/<script src=\"\.\.\/state_logic\.js\"><\/script>/g, '');
        
        fs.writeFileSync(filePath, content, 'utf8');
    }
});
console.log('Bulk Cleanup Complete!');
