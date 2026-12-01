import express from "express";

const app = express();
app.use(express.json());


app.get("/BMO/Forside/bmo", (req, res) => {
    mysqlConnection.query(
        `
            SELECT *
            FROM anmeldelser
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
        SELECT *
        FROM anmeldelser
        ORDER BY kit_score DESC
        LIMIT 5;
        `,
        (error, results) => {
            res.json(results);
        }
    );
});


const bmo_community = client.db("bmo_community");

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
        }) // Taget fra pokemon-scouting opgave
        .catch(error => {
            res.send(error.message);
        });
});

app.listen(3000, () => {
    console.log("API running on port 3000");
});
// SLUT - Taget fra pokemon-scouting opgave


