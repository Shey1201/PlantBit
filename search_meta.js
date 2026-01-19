
const fs = require('fs');
const path = require('path');

function searchInDir(startPath, filter) {
    if (!fs.existsSync(startPath)) {
        return;
    }

    const files = fs.readdirSync(startPath);
    for (let i = 0; i < files.length; i++) {
        const filename = path.join(startPath, files[i]);
        const stat = fs.lstatSync(filename);
        if (stat.isDirectory()) {
            searchInDir(filename, filter);
        } else if (filename.endsWith('.mjs') || filename.endsWith('.js')) {
             // Only search mjs and js files
             try {
                const content = fs.readFileSync(filename, 'utf8');
                if (content.includes('import.meta')) {
                    console.log('Found import.meta in:', filename);
                }
             } catch (e) {
                 // ignore
             }
        }
    }
}

console.log('Searching for import.meta in node_modules...');
searchInDir(path.resolve(__dirname, 'node_modules'), '.js');
console.log('Done.');
