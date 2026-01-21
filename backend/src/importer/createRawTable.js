const db = require('../config/db');

module.exports = async function createRawTable(tableName, headers) {
    const columns = headers.map(h => `\`${h}\` LONGTEXT NULL`).join(',\n');

    const sql = `
        DROP TABLE IF EXISTS \`${tableName}\`;
        CREATE TABLE \`${tableName}\` (
            ${columns}
        ) ENGINE=InnoDB DEFAULT CHARSET=latin1;
    `;

    await db.query(sql);
};
