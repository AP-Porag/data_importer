const express = require('express');
const multer = require('multer');
const path = require('path');

const extractHeaders = require('../importer/extractHeaders');
const createRawTable = require('../importer/createRawTable');
const importFile = require('../importer/importFile');

const router = express.Router();

const upload = multer({
    dest: path.join(__dirname, '../../../uploads')
});

router.post('/', upload.array('files'), async (req, res) => {
    const results = [];

    let totalRows = 0;
    let fileIndex = 1;

    console.log(`📂 Found ${req.files.length} files to import\n`);

    for (const file of req.files) {
        try {
            const tableName = `raw_${file.originalname.replace('.txt','').toLowerCase()}`;

            console.log(`📄 [${fileIndex}/${req.files.length}] filename: ${file.originalname}`);
            console.log(`   ➜ Table: ${tableName}`);

            const headers = await extractHeaders(file.path);
            await createRawTable(tableName, headers);

            const rows = await importFile(tableName, file.path, headers);

            totalRows += rows;

            console.log(`   ✅ Imported ${rows.toLocaleString()} rows\n`);

            results.push({
                file: file.originalname,
                headers: headers,
                table: tableName,
                rows
            });
        } catch (err) {
            results.push({
                file: file.originalname,
                headers: null,
                error: err.message
            });
            console.error(`   ❌ FAILED: ${err.message}\n`);
        }
        fileIndex++;
    }
    console.log(`   ✅ Total ${req.files.length} Imported Successfully! \n`);
    res.json(results);
});

module.exports = router;
