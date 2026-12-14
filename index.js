// Vi bruger et if statement så grafen kun bliver oprettet på den side, hvor bmoChart ligger
if (document.getElementById("bmoChart")) {

// Vi fetcher vores anmeldelser og bruger et for loop til at gemme dem i et array til vores scatter chart
    fetch("http://localhost:3000/chartdata")
        .then(response => response.json())
        .then(data => {

            console.log("Graf data:", data);

            const chartData = [];

            for (const anmeldelse of data) {
                chartData.push({
                    x: Number(anmeldelse.bmo_score),
                    y: Number(anmeldelse.kit_score),
                    navn: anmeldelse.navn
                });
            }

            // Vi har brugt Chart.js hjemmeside til at lave vores scatter chart
            // https://www.chartjs.org/docs/latest/charts/scatter.html

            new Chart(document.getElementById("bmoChart"), {
                type: "scatter",

                data: {
                    datasets: [{
                        label: "BMO og KIT-score",
                        data: chartData,
                        backgroundColor: "#E05726",
                        borderColor: "#E05726",
                        pointRadius: 5,
                        pointHoverRadius: 8
                    }]
                },
// Gør at grafen automatisk tilpasser sig skærmstørrelsen
                options: {
                    responsive: true,
// Akser og overskrifter
// https://www.chartjs.org/docs/latest/axes/labelling.html
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: "BMO-score",
                                color: "#E05726",
                                font: {
                                    size: 18,
                                    weight: "bold"
                                }
                            },
                            ticks: {
                                font: {
                                    size: 14
                                }
                            },
                            grid: {
                                color: "#E8D5BC"
                            }
                        },

                        y: {
                            title: {
                                display: true,
                                text: "KIT-score",
                                color: "#E05726",
                                font: {
                                    size: 18,
                                    weight: "bold"
                                }
                            },
                            // Grid og ticks
                            // https://www.chartjs.org/docs/latest/axes/styling.html

                            ticks: {
                                font: {
                                    size: 14
                                }
                            },
                            grid: {
                                color: "saddlebrown"
                            }
                        }
                    },
// Skjuler den automatiske forklaring, da vi allerede har navngivet akserne
                    plugins: {
                        legend: {
                            display: false
                        },
// Tooltip og callbacks
// https://www.chartjs.org/docs/latest/configuration/tooltip.html
                        tooltip: {
                            titleFont: {
                                size: 18
                            },
                            bodyFont: {
                                size: 16
                            },
                            padding: 14,
                            bodySpacing: 6,
                            titleMarginBottom: 8,
// Her bruger vi context.raw til at vise dataen, når man hover over en af prikkerne på charten
                            callbacks: {
                                title: () => "",

                                label: context => [
                                    context.raw.navn,
                                    "BMO-score: " + context.raw.x,
                                    "KIT-score: " + context.raw.y,
                                    ""
                                ]
                            }
                        }
                    }
                }
            });
        })
        .catch(error => console.log("Graf fejl:", error));
}





// Her fetcher vi vores top 5 BMO fra endpointet som bruges i et for loop til at vise bageriernes navne og scores i en liste.
function fetchBMO() {
    fetch("http://localhost:3000/BMO/Forside/bmo")
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById("topBMO");

            for (let i = 0; i < 5; i++) {
                const li = document.createElement("li");

                li.textContent = data[i].navn + " - " + data[i].bmo_score;

                list.appendChild(li);
            }
        });
}

fetchBMO();

// Her fetcher vi vores top 5 Kitscores fra endpointet som bruges i et for loop til at vise bageriernes navne og scores i en liste.
function fetchKIT() {
    fetch("http://localhost:3000/BMO/Forside/kit")
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById("topKIT");

            for (let i = 0; i < 5; i++) {
                const li = document.createElement("li");

                li.textContent = data[i].navn + " - " + data[i].kit_score;

                list.appendChild(li);
            }
        });
}
fetchKIT();

// Her fetcher vi vores top 10 BMO fra endpointet som bruges i et for loop til at vise bageriernes navne og scores i en liste.
function fetchTop10BMO() {
    fetch("http://localhost:3000/BMO/top10/bmo")
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById("top10BMO");

            for (let i = 0; i < 10; i++) {
                const li = document.createElement("li");

                li.textContent = data[i].navn + " - " + data[i].bmo_score;

                list.appendChild(li);
            }
        });
}

fetchTop10BMO();
// Her fetcher vi vores top 10 Kitscores fra endpointet som bruges i et for loop til at vise bageriernes navne og scores i en liste.
function fetchTop10KIT() {
    fetch("http://localhost:3000/BMO/top10/kit")
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById("top10KIT");

            for (let i = 0; i < 10; i++) {
                const li = document.createElement("li");

                li.textContent = data[i].navn + " - " + data[i].kit_score;

                list.appendChild(li);
            }
        });
}

fetchTop10KIT();





const formular = document.getElementById("form-forslag");


    formular.addEventListener("submit", function (event) {
        event.preventDefault();

        const navn = document.getElementById("navn").value;
        const sted = document.getElementById("sted").value;
        const by = document.getElementById("by").value;
        const forslag = document.getElementById("forslag-sted").value;

// Vi har brugt AI til at skulle formentere det til JSON da vi kun vidste fra pokemon-scouting hvordan man gør til SQL

        fetch("http://localhost:3000/community/forslag", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                navn: navn,
                bageri_navn: sted,
                by: by,
                kommentar: forslag
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log(data);

                document.getElementById("besked").textContent =
                    "Tak for dit forslag, " + navn + "!";

                formular.reset();
            });
    });
    // Slut


// Dette er lavet sammen med AI hvor vi har fået hjælp til at sammensæt de forskellige dele og forståelse
function fetchForslag() {

    console.log("fetchForslag kører");

    fetch("http://localhost:3000/community/forslag")
        .then(response => response.json())
        .then(data => {

            console.log(data);

            const list = document.getElementById("community-forslag");

            list.innerHTML = "";

            for (let i = 0; i < data.length; i++) {

                const p = document.createElement("p");
                const button = document.createElement("button");
                const counter = document.createElement("p");

                const box = document.createElement("div");
                box.classList.add("forslag");

                p.textContent = data[i].bageri_navn + " - " +
                    data[i].by + " - " + data[i].kommentar;

                button.textContent = "Stem";

                let votes = 0;
                counter.textContent = votes;

                button.addEventListener("click", () => {
                    votes++;
                    counter.textContent = votes;
                });

                box.appendChild(p);
                box.appendChild(button);
                box.appendChild(counter);
                list.appendChild(box);
            }
        });
}

if (document.getElementById("community-forslag")) {
    fetchForslag();
}
// Slut








