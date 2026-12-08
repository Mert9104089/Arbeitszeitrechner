function collapse() {
    var toggle = document.getElementById("MjWillUesAufb");
    if (toggle.style.display === "none") {
        toggle.style.display = "block";
    } else {
        toggle.style.display = "none";
    }

}

function calc() {
let minderjaehrig = document.getElementById("minderjaehrig").checked;    
let mjZwoelfUes = document.getElementById("MJUES").checked;

let sollZeit = document.getElementById("sollZeit").value;
let sollTeil = sollZeit.split(":");

let minStunden = Number(sollTeil[0]);
let minMinuten = Number(sollTeil[1]);

if (isNaN(minStunden)) {
    minStunden = 0;
}

if (isNaN(minMinuten)) {
    minMinuten = 0;
}

let einZeit = document.getElementById("einZeit").value;
let einTeil = einZeit.split(":");

let einStunden = Number(einTeil[0]);
let einMinuten = Number(einTeil[1]);

if (isNaN(einStunden)) {
    einStunden = 0;
}

if (isNaN(einMinuten)) {
    einMinuten = 0;
}

let mehrZeit = document.getElementById("mehrZeit").value;
let mehrTeil = mehrZeit.split(":");

let stundenueber = Number(mehrTeil[0]);
let minutenueber = Number(mehrTeil[1]);

if (isNaN(stundenueber)) {
    stundenueber = 0;
}
 
if (isNaN(minutenueber)) {
    minutenueber = 0;
}

let ausStunden;
let ausMinuten;

let plusmin = document.getElementById("plusMin").value;


ausStunden = einStunden + minStunden;
ausMinuten = einMinuten + minMinuten;

if (minderjaehrig && mjZwoelfUes) {
    ausMinuten = ausMinuten + 12;
}
   
if (plusmin === "abb") {
    ausMinuten = ausMinuten - minutenueber;
    ausStunden = ausStunden - stundenueber;
    stundenueber = stundenueber * -1;
    minutenueber = minutenueber * -1;
}

if (plusmin === "auf") {
    ausMinuten = ausMinuten + minutenueber;
    ausStunden = ausStunden + stundenueber;
}

console.log(plusmin)

while (ausMinuten >= 60) {
    ausMinuten = ausMinuten - 60; ausStunden = ausStunden + 1;
}

if (minderjaehrig && minStunden > 6) {
    ausStunden = ausStunden + 1;
} else if (minStunden + stundenueber > 9) {
    ausMinuten = ausMinuten + 45;
} else if (minStunden + stundenueber > 6) {
    ausMinuten = ausMinuten + 30;
}




while (ausMinuten >= 60) {
    ausMinuten = ausMinuten - 60; ausStunden = ausStunden + 1;
}

    while (ausStunden >= 24) {
    ausStunden = ausStunden -24
}

while (ausMinuten < 0) {
    ausMinuten = ausMinuten * + 1;
}

document.getElementById("gehzeit").value = ausStunden + ":" + ausMinuten;

}