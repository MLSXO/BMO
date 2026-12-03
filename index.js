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
    let slides = document.getElementsByClassName("mySlides fade");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
    slides[slideIndex-1].style.display = "block";
    setTimeout(showSlides, 20000); // Change image every 20 seconds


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