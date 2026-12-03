const formular=document.getElementById("form-forslag");
console.log(formular);
formular.addEventListener("submit",function (event){
    event.preventDefault();
    const navn = document.getElementById("navn").value;
    const sted = document.getElementById("sted").value;
    const by = document.getElementById("by").value;
    const forslag = document.getElementById("forslag-sted").value;

    console.log(navn, sted, by, forslag);
    document.getElementById("besked").textContent=
        "Tak for dit forslag, "+navn+"!";
    formular.reset()
});