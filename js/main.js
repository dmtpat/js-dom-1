console.log(document.querySelector("#accendiSpegni").classList);
let lampState = false;
console.log(`stato iniziale, lampadina è spenta, il suo stato è : ${lampState}`)
document.querySelector("#accendiSpegni").addEventListener("click", function () {
    console.log("Cliccato");
    //condizione verifica stato di lamp
    if (!lampState) {
        console.log("lampadina spenta, la accendiamo");
        lampState = true;
        document.querySelector("#accendiSpegni").classList.toggle("on");
        document.querySelector("#accendiSpegni").classList.toggle("off");
        document.querySelector("#lampadina").src = ("./img/yellow_lamp.png");
    } else {
        console.log("lampadina accesa, la spegniamo");
        lampState = false;
        document.querySelector("#accendiSpegni").classList.toggle("on");
        document.querySelector("#accendiSpegni").classList.toggle("off");
        document.querySelector("#lampadina").src = ("./img/white_lamp.png");
    }
    /*
        console.log("Cliccato");
        document.querySelector("#lampadina").src = ("./img/yellow_lamp.png");
      
        document.querySelector("#accendiSpegni").classList.toggle("on")
        console.log("Lampadina accesa");
        console.log(document.querySelector("#accendiSpegni").classList);
        
        document.querySelector("#accendiSpegni").classList.toggle("off")
        const arrayClassiLamp = document.querySelector("#accendiSpegni").classList; 
        console.log("arrai di classi",arrayClassiLamp);
        if (arrayClassiLamp.includes("off")){
            document.getElementById("accendiSpegni").innerHTML = "Spegni";
        }
        console.log("lampadina spenta");
        console.log(document.querySelector("#accendiSpegni").classList);
    
        //document.querySelector("#lampadina").src.toggle("./img/white_lamp.png");
        //console.log(document.querySelector("#lampadina").classList);
        */

});