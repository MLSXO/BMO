let slideIndex = 1;
showSlides(slideIndex);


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
    setTimeout(showSlides, 20000); // Change image every 20 seconds
}

fetch("http://localhost:3000/chartdata")
    .then(response => response.json())
    .then(data => {


        const chartData = [];
        for (const anmeldelse of data) {
            chartData.push({
                x: Number(anmeldelse.bmo_score),
                y: Number(anmeldelse.kit_score),
                navn: anmeldelse.navn
            });
        }
        // vi har brugt chart.js hjemmeside til det her kode https://www.chartjs.org/docs/latest/charts/scatter.html
        new Chart(document.querySelector("#bmoChart"), {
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
                            color: "#E8D5BC"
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
                            title: context => context[0].raw.navn,
                            label: context => [
                                "BMO-score: " + context.raw.x,
                                "KIT-score: " + context.raw.y
                            ]
                        }
                    }
                }
            }
        });
    });
