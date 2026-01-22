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

    for (const file of req.files) {
        try {
            const tableName = `raw_${file.originalname.replace('.txt','').toLowerCase()}`;

            const headers = await extractHeaders(file.path);
            await createRawTable(tableName, headers);

            const rows = await importFile(tableName, file.path, headers);

            results.push({
                file: file.originalname,
                table: tableName,
                rows
            });
        } catch (err) {
            results.push({
                file: file.originalname,
                error: err.message
            });
        }
    }

    res.json(results);
});

module.exports = router;
