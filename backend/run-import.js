const path = require('path');
const extractHeaders = require('./src/importer/extractHeaders');
const createRawTable = require('./src/importer/createRawTable');
const importFile = require('./src/importer/importFile');

(async () => {
    try {
        const filePath = path.resolve('../data/Real Property Data/real_acct.txt');
        const tableName = 'raw_real_acct';

        console.log('Extracting headers...');
        const headers = await extractHeaders(filePath);

        console.log('Creating table...');
        await createRawTable(tableName, headers);

        console.log('Importing data...');
        await importFile(tableName, filePath, headers);

        console.log('✅ Import complete');
        process.exit();
    } catch (err) {
        console.error('❌ Import failed:', err.message);
        process.exit(1);
    }
})();
