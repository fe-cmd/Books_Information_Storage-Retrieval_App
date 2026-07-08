const fs = require("fs");
const csv = require("csv-parser");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded book images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================= DATABASE =================

const db = new sqlite3.Database(
    path.join(__dirname, "database", "book_inventory.db"),
    (err) => {
        if (err) {
            console.error("Database connection failed:", err.message);
        } else {
            console.log("SQLite Database Connected.");

            createBooksTable();
        }
    }
);

// ================= CREATE TABLE =================

function createBooksTable() {

    const sql = `
        CREATE TABLE IF NOT EXISTS Books (

            BookID INTEGER PRIMARY KEY AUTOINCREMENT,

            Title TEXT NOT NULL,

            Author TEXT NOT NULL,

            Genre TEXT,

            Subject TEXT,

            ISBN TEXT,

            Publisher TEXT,

            Year INTEGER,

            Pages INTEGER,

            Language TEXT,

            Keywords TEXT,

            Description TEXT,

            CoverImage TEXT,

            Status TEXT,

            DateAdded TEXT,

            Rating REAL

        )
    `;

    db.run(sql, (err) => {

        if (err) {

            console.log(err.message);

        } else {

            console.log("Books table created successfully.");

            // Check if the table already has data
            checkDatabase();

        }

    });

}

function checkDatabase() {

    console.log("----------------------------------------");
    console.log("Checking Books Database...");
    console.log("----------------------------------------");

    db.get("SELECT COUNT(*) AS total FROM Books", (err, row) => {

        if (err) {

            console.error("Database Check Failed:", err.message);
            return;

        }

        if (row.total === 0) {

            console.log("Database is empty.");
            console.log("Starting CSV import...\n");

            importCSV();

        } else {

            console.log(`Database already contains ${row.total} books.`);
            console.log("Skipping CSV import.\n");

        }

    });

}

function importCSV() {

    const books = [];

    fs.createReadStream(path.join(__dirname, "database", "books.csv"))
        .pipe(csv())
        .on("data", (row) => {

            books.push(row);

        })

        .on("end", () => {

            console.log("Importing books...");

            db.serialize(() => {

                db.run("BEGIN TRANSACTION");

                const stmt = db.prepare(`

                    INSERT INTO Books(

                        Title,
                        Author,
                        Genre,
                        Subject,
                        ISBN,
                        Publisher,
                        Year,
                        Pages,
                        Language,
                        Keywords,
                        Description,
                        CoverImage,
                        Status,
                        DateAdded,
                        Rating

                    )

                    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)

                `);

                books.forEach(book => {

                    stmt.run([

                        book.Title,
                        book.Author,
                        book.Genre,
                        book.Subject,
                        book.ISBN,
                        book.Publisher,
                        book.Year,
                        book.Pages,
                        book.Language,
                        book.Keywords,
                        book.Description,
                        book.CoverImage,
                        book.Status,
                        book.DateAdded,
                        book.Rating

                    ]);

                });

                stmt.finalize();

              db.run("COMMIT", (err) => {

    if (err) {

        console.error(err.message);

    } else {

        console.log("----------------------------------------");
        console.log("CSV Import Completed Successfully");
        console.log("----------------------------------------");
        console.log(`Books Imported : ${books.length}`);
        console.log("");

    }

});
            });

        });

}

// ================= ROUTES =================

app.get("/api/books", (req, res) => {

    const {
        subject,
        language,
        status,
        search,
        pageRange,
        yearRange,
        limit
    } = req.query;

    let sql = "SELECT * FROM Books WHERE 1=1";
    const params = [];

    // Subject Filter
    if (subject) {
        sql += " AND Subject = ?";
        params.push(subject);
    }

    // Language Filter
    if (language) {
        sql += " AND Language = ?";
        params.push(language);
    }

    // Status Filter
    if (status) {
        sql += " AND Status = ?";
        params.push(status);
    }

    // Search
    if (search) {

        sql += `
        AND (
            Title LIKE ?
            OR Author LIKE ?
            OR Subject LIKE ?
            OR Keywords LIKE ?
            OR ISBN LIKE ?
        )
        `;

        const keyword = `%${search}%`;

        params.push(
            keyword,
            keyword,
            keyword,
            keyword,
            keyword
        );
    }

    // Pages Filter
    if (pageRange) {

        switch(pageRange){

            case "1-200":
                sql += " AND Pages BETWEEN 1 AND 200";
                break;

            case "201-500":
                sql += " AND Pages BETWEEN 201 AND 500";
                break;

            case "501-1000":
                sql += " AND Pages BETWEEN 501 AND 1000";
                break;

            case "1000+":
                sql += " AND Pages > 1000";
                break;
        }

    }

    // Year Filter
    if(yearRange){

        switch(yearRange){

            case "before2000":
                sql += " AND Year < 2000";
                break;

            case "2000-2010":
                sql += " AND Year BETWEEN 2000 AND 2010";
                break;

            case "2011-2020":
                sql += " AND Year BETWEEN 2011 AND 2020";
                break;

            case "2021+":
                sql += " AND Year >= 2021";
                break;
        }

    }

    sql += " ORDER BY Title ASC";

    if(limit){

        sql += ` LIMIT ${parseInt(limit)}`;

    }

    db.all(sql, params, (err, rows)=>{

        if(err){

            return res.status(500).json({

                success:false,
                message:err.message

            });

        }

        res.json({

            success:true,
            total:rows.length,
            books:rows

        });

    });

});

app.get("/api/subjects", (req, res) => {

    db.all(
        "SELECT DISTINCT Subject FROM Books ORDER BY Subject ASC",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                subjects: rows
            });

        }
    );

});

app.get("/api/languages", (req, res) => {

    db.all(
        "SELECT DISTINCT Language FROM Books ORDER BY Language ASC",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                languages: rows
            });

        }
    );

});

app.get("/api/statuses", (req, res) => {

    db.all(
        "SELECT DISTINCT Status FROM Books ORDER BY Status ASC",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                statuses: rows
            });

        }
    );

});

// Serve React only in production
if (process.env.NODE_ENV === "production") {

    app.use(express.static(path.join(__dirname, "../frontend/build")));

    app.get("*", (req, res) => {

        res.sendFile(
            path.join(__dirname, "../frontend/build/index.html")
        );

    });

}

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("========================================");
    console.log(" Information Storage & Retrieval System ");
    console.log("========================================");
    console.log(` Server Running : http://localhost:${PORT}`);
    console.log("========================================");

});