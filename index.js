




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