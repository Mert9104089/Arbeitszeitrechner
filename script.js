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

let minStunden = Number(document.getElementById("sollStunden").value);
let minMinuten = Number(document.getElementById("sollMin").value);

let einStunden = Number(document.getElementById("einStunden").value);
let einMinuten = Number(document.getElementById("einMinuten").value);

let stundenueber = Number(document.getElementById("ueberStunden").value);
let minutenueber = Number(document.getElementById("ueberMinuten").value);

let ausStunden;
let ausMinuten;

ausStunden = einStunden + minStunden;
ausMinuten = einMinuten + minMinuten;

if (minderjaehrig && mjZwoelfUes) {
    ausMinuten = ausMinuten + 12;
}
   
    ausMinuten = ausMinuten - minutenueber;
    ausStunden = ausStunden - stundenueber;



if (minderjaehrig && minStunden > 6) {
    ausStunden = ausStunden + 1;
} else if (minStunden >= 9) {
    ausMinuten = ausMinuten + 45;
} else if (minStunden >= 6) {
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