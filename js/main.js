document.querySelector("#accendiSpegni").addEventListener("click", function () {
    console.log("Cliccato");
    document.querySelector("#lampadina").src = ("./img/yellow_lamp.png");
    console.log(document.querySelector("#lampadina").classList);
    //document.querySelector("#lampadina").src.toggle("./img/white_lamp.png");
    //console.log(document.querySelector("#lampadina").classList);

})