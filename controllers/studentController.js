const db = require('../config/db.js');

//Create Student
exports.createStudent = (req, res) => {
    const { name, age, email, course } = req.body;

    const sql = "INSERT INTO students (name, age, email, course) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, age, email, course], (err, result) => {
        if (err) {
            console.error(err);
            // Handle duplicate email
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({
                    message: "Email already exists"
                });
            }
            return res.status(500).json({ message: "DB error" });
        }

        res.status(201).json({ message: "Student created", studentId: result.insertId });
        console.log("Student entry created successfully");
    });
}

// //Get students based on Pagenation 
// exports.getStudents = (req, res) => {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;

//     const offset = (page - 1) * limit;

//     const sql = "SELECT * FROM students LIMIT ? OFFSET ?";

//     db.query(sql, [limit, offset], (err, results) => {
//        if(err){
//         console.log(err);
//         return res.status(500).json({message: "DB error"});
//        } 

//        res.json({page, limit, data: results});
//        console.log("Pagenation Works on broswer");
//     });
// }

//Search students based on Pagenation & Filter
// exports.getStudents = (req, res) => {

//     let { page, limit, name, age, email, course } = req.query;

//     let sql = "SELECT * FROM students WHERE 1=1";
//     let values = [];

//     // Name search (starts with, case-insensitive)
//     if (name) {
//         sql += " AND LOWER(name) LIKE LOWER(?)";
//         values.push(`${name}%`);
//     }

//     //Email search (starts with, case-insensitive)
//     if (email) {
//         sql += " AND LOWER(email) LIKE LOWER(?)";
//         values.push(`${email}%`);
//     }

//     //Course search (starts with, case-insensitive)
//     if (course) {
//         sql += " AND LOWER(course) LIKE LOWER(?)";
//         values.push(`${course}%`);
//     }

//     //Age filter (exact match)
//     if (age) {
//         sql += " AND age = ?";
//         values.push(age);
//     }

//     //Apply pagination ONLY if both exist
//     if (page && limit) {
//         page = parseInt(page);
//         limit = parseInt(limit);

//         const offset = (page - 1) * limit;
//         sql += " LIMIT ? OFFSET ?";
//         values.push(limit, offset);
//     }

//     db.query(sql, values, (err, results) => {
//         if (err) {
//             console.error(err);
//             return res.status(500).json({ message: "DB error" });
//         }

//         res.json({
//             pagination: page && limit ? { page, limit } : "not applied",
//             count: results.length,
//             data: results
//         });
//     });
// };

exports.getStudents = (req, res) => {

    let { page, limit, name, age, email, course } = req.query;

    let baseSql = "FROM students WHERE 1=1";
    let values = [];

    // Filters
    if (name) {
        baseSql += " AND LOWER(name) LIKE LOWER(?)";
        values.push(`${name}%`);
    }

    if (email) {
        baseSql += " AND LOWER(email) LIKE LOWER(?)";
        values.push(`${email}%`);
    }

    if (course) {
        baseSql += " AND LOWER(course) LIKE LOWER(?)";
        values.push(`${course}%`);
    }

    if (age) {
        baseSql += " AND age = ?";
        values.push(age);
    }

    // COUNT QUERY (total records)
    const countSql = "SELECT COUNT(*) as total " + baseSql;

    db.query(countSql, values, (err, countResult) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "DB error" });
        }

        const total = countResult[0].total;

        // DATA QUERY
        let dataSql = "SELECT * " + baseSql;
        let dataValues = [...values];

        if (page && limit) {
            page = parseInt(page);
            limit = parseInt(limit);

            const offset = (page - 1) * limit;
            dataSql += " LIMIT ? OFFSET ?";
            dataValues.push(limit, offset);
        }

        db.query(dataSql, dataValues, (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: "DB error" });
            }

            res.json({
                total,              //total records in DB
                count: results.length, //records in this page
                data: results
            });
        });
    });
};