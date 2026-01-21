const fs = require('fs');
const path = require('path');

module.exports = function scanFolders(baseDir) {
    const result = [];

    const folders = fs.readdirSync(baseDir, { withFileTypes: true })
        .filter(d => d.isDirectory());

    for (const folder of folders) {
        const folderPath = path.join(baseDir, folder.name);

        const files = fs.readdirSync(folderPath)
            .filter(f => f.toLowerCase().endsWith('.txt'));

        for (const file of files) {
            result.push({
                folder: folder.name,
                file: file,
                fullPath: path.join(folderPath, file)
            });
        }
    }

    return result;
};
