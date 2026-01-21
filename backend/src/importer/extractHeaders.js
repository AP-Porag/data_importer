const fs = require('fs');
const readline = require('readline');

module.exports = async function extractHeaders(filePath) {
    const rl = readline.createInterface({
        input: fs.createReadStream(filePath),
        crlfDelay: Infinity
    });

    for await (const line of rl) {
        rl.close();
        return line.split('\t').map(h => h.trim());
    }
};
