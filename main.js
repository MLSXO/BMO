import "dotenv/config";
import express from "express";
import mysql from "mysql2";
import { MongoClient } from "mongodb";
import cors from "cors";

// MySQL forbindelse
const mysqlConnection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

const connection = mysqlConnection;

// MongoDB forbindelse
const client = new MongoClient(process.env.MONGO_URI);
await client.connect();
const bmo_community = client.db(process.env.MONGO_DB);

const app = express();
app.use(express.json());
app.use(cors());




// Her henter vi de 5 bedst bedømte Bmo og deres bagerinavne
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
// Her henter vi de 5 bedst bedømte Kitscores og deres bagerinavne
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


// Her bruger vi JOIN til at hente bagerinavne, Bmoscores og Kitscores til vores scatter chart.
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

// Her henter vi de 10 bedst bedømte Bmo og deres bagerinavne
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



// Her henter vi de 10 bedst bedømte Kitscores og deres bagerinavne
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


// Taget fra pokemon-scouting
app.get("/community/forslag", (req, res) => {

    bmo_community.collection("forslag")
        .find({})// Henter alt i arrayet
        .toArray()// Omdanner resultatet til et array
        .then(results => {
            res.json(results);
        });
});


// Taget fra pokemon-scouting app.post("/trainers/:id/scouting/watchlist"
app.post("/community/forslag", (req, res) => {

    const values = {
        navn: req.body.navn,
        bageri_navn: req.body.bageri_navn,
        by: req.body.by,
        kommentar: req.body.kommentar
    };

    bmo_community.collection("forslag")
        .insertOne(values)
        .then(results => {
            res.json(results);
        });
});
//Slut


// Pokemon-scouting api
app.listen(3000, () => {
    console.log("API running on port 3000");
});
// SLUT Pokemon-scouting API