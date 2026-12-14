import express from "express";
import mysql from "mysql2";
import { MongoClient } from "mongodb";
import cors from "cors";

// MySQL forbindelse
const mysqlConnection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "DitNyePassword123!",
    database: "bmo",
});

const connection = mysqlConnection;

// MongoDB forbindelse
const client = new MongoClient("mongodb://localhost:27017");
await client.connect();
const bmo_community = client.db("bmo_community");

const app = express();
app.use(express.json());
app.use(cors());


app.get("/BMO/Forside/bmo", (req, res) => {
    mysqlConnection.query(
        `
            SELECT bagerier.navn, anmeldelser.bmo_score
            FROM anmeldelser
             JOIN bagerier
         ON anmeldelser.bageri_id = bagerier.bageri_id
            ORDER BY bmo_score DESC
                LIMIT 5;
        `,
        (error, results) => {
            res.json(results);
        }
    );
});

app.get("/BMO/Forside/kit", (req, res) => {
    mysqlConnection.query(
        `
        SELECT bagerier.navn, anmeldelser.kit_score
        FROM anmeldelser
        JOIN bagerier
        ON anmeldelser.bageri_id = bagerier.bageri_id
        ORDER BY kit_score DESC
        LIMIT 5;
        `,
        (error, results) => {
            res.json(results);
        }
    );
});


app.post("/community/forslag", (req, res) => {

    const forslag = {
        brugernavn: req.body.brugernavn,
        bageri_navn: req.body.bageri_navn,
        kommentar: req.body.kommentar,
        godkendt: false
    };

    bmo_community.collection("forslag")
        .insertOne(forslag)
        .then(results => {
            res.json(results);
        })
        .catch(error => {
            res.send(error.message);
        });
});

app.get("/chartdata", (req, res) => {
    connection.query(
        `SELECT bagerier.navn, anmeldelser.bmo_score, anmeldelser.kit_score
         FROM anmeldelser
                  JOIN bagerier
                       ON anmeldelser.bageri_id = bagerier.bageri_id`,
        (error, results) => {
            if (error) {
                return res.status(500).send(error.message);
            }
            res.send(results);
        }
    );
});

app.get("/BMO/top10/bmo", (req, res) => {
    mysqlConnection.query(
        `
        SELECT bagerier.navn, anmeldelser.bmo_score
        FROM anmeldelser
        JOIN bagerier
        ON anmeldelser.bageri_id = bagerier.bageri_id
        ORDER BY bmo_score DESC
        LIMIT 10;
        `,
        (error, results) => {
            res.json(results);
        }
    );
});



app.get("/BMO/top10/kit", (req, res) => {
    mysqlConnection.query(
        `
        SELECT bagerier.navn, anmeldelser.kit_score
        FROM anmeldelser
        JOIN bagerier
        ON anmeldelser.bageri_id = bagerier.bageri_id
        ORDER BY kit_score DESC
        LIMIT 10;
        `,
        (error, results) => {
            res.json(results);
        }
    );
});






// Pokemon-scouting api
app.listen(3000, () => {
    console.log("API running on port 3000");
});
// SLUT Pokemon-scouting API