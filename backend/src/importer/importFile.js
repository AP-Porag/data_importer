// const db = require('../config/db');
//
// module.exports = async function importFile(tableName, filePath, headers) {
//
//     // 1️⃣ (@col1, @col2, ...)
//     const userVars = headers.map(h => `@${h}`).join(', ');
//
//     // 2️⃣ col1 = NULLIF(@col1, ''), ...
//     const setClause = headers
//         .map(h => `\`${h}\` = NULLIF(@${h}, '')`)
//         .join(',\n');
//
//     const sql = `
//         LOAD DATA LOCAL INFILE ?
//         INTO TABLE \`${tableName}\`
//         CHARACTER SET latin1
//         FIELDS TERMINATED BY '\\t'
//         LINES TERMINATED BY '\\r\\n'
//         IGNORE 1 LINES
//         (${userVars})
//         SET
//         ${setClause};
//     `;
//
//     await db.query(sql, [filePath]);
// };

const db = require('../config/db');

module.exports = async function importFile(tableName, filePath, headers) {

    const userVars = headers.map(h => `@${h}`).join(', ');

    const setClause = headers
        .map(h => `\`${h}\` = NULLIF(@${h}, '')`)
        .join(',\n');

    const sql = `
        LOAD DATA LOCAL INFILE ?
        INTO TABLE \`${tableName}\`
        CHARACTER SET latin1
        FIELDS TERMINATED BY '\\t'
        LINES TERMINATED BY '\\r\\n'
        IGNORE 1 LINES
        (${userVars})
        SET
        ${setClause};
    `;

    const [result] = await db.query(sql, [filePath]);

    return result.affectedRows || 0;
};

