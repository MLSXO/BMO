//slideshow taget fra: https://www.w3schools.com/howto/howto_js_slideshow.asp
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
}


showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
    slides[slideIndex-1].style.display = "block";
    setTimeout(showSlides, 5000); // Change image every 2 seconds
    //taget fra https://www.w3schools.com/howto/howto_js_slideshow.asp indtil her
}

if (document.getElementById("bmoChart")) {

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

            // Vi har brugt Chart.js hjemmeside til denne kode:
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

                options: {
                    responsive: true,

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

                    plugins: {
                        legend: {
                            display: false
                        },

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








