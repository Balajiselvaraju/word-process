const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Balaji@2618",
    database: "textdb"
});

db.connect(err => {
    if (err) console.log(err);
    else console.log("MySQL Connected");
});



app.post("/api/save", (req, res) => {

    const {
        inputText,
        totalWords,
        longestWord,
        shortestWord,
        mostRepeatedWord,
        repeatCount,
        dateTime
    } = req.body;

    
    let [date, time] = dateTime.split(" ");

    
    let process = `
Total Words: ${totalWords},
Longest Word: ${longestWord},
Shortest Word: ${shortestWord},
Most Repeated: ${mostRepeatedWord} (${repeatCount})
`;

    const sql = `
    INSERT INTO text_analysis (paragraph, process, date, time)
    VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [inputText, process, date, time], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send("Error saving data");
        } else {
            res.send("Saved Successfully");
        }
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});