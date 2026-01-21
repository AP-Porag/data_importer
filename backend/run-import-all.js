const path = require('path');
const scanFolders = require('./src/importer/scanFolders');
const extractHeaders = require('./src/importer/extractHeaders');
const createRawTable = require('./src/importer/createRawTable');
const importFile = require('./src/importer/importFile');

(async () => {
    const baseDataDir = path.resolve('../data');
    const files = scanFolders(baseDataDir);

    console.log(`📂 Found ${files.length} files to import\n`);

    let totalRows = 0;
    let fileIndex = 1;

    for (const item of files) {
        const tableName = `raw_${item.file.replace('.txt', '').toLowerCase()}`;

        console.log(`📄 [${fileIndex}/${files.length}] ${item.folder}/${item.file}`);
        console.log(`   ➜ Table: ${tableName}`);

        try {
            const headers = await extractHeaders(item.fullPath);

            await createRawTable(tableName, headers);

            const rows = await importFile(tableName, item.fullPath, headers);

            totalRows += rows;

            console.log(`   ✅ Imported ${rows.toLocaleString()} rows\n`);
        } catch (err) {
            console.error(`   ❌ FAILED: ${err.message}\n`);
        }

        fileIndex++;
    }

    console.log('==============================');
    console.log(`🎉 IMPORT COMPLETE`);
    console.log(`📄 Files processed: ${files.length}`);
    console.log(`📊 Total rows imported: ${totalRows.toLocaleString()}`);
    console.log('==============================');

    process.exit();
})();
