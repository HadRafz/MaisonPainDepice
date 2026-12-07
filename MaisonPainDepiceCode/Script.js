
/* éléments */
const bonbons = document.querySelectorAll(".decor");
const zone = document.getElementById("zone-maison");
const bouton = document.getElementById("btn-effacer");

/* Enregistrer l'image du bonbon choisi */
let imageChoisie = "";
let bonbonDeplace = null;

/* Quand on prend un bonbon */
bonbons.forEach(function(bonbon) {

    bonbon.addEventListener("dragstart", function(event) {
        imageChoisie = bonbon.src;
        bonbonDeplace = null;
        event.dataTransfer.setData("text/plain", bonbon.src);
    });

});

/* Permet de déplacer un bonbon déjà placé */
zone.addEventListener("dragstart", function(event) {

    if (event.target.classList.contains("decor-pose")) {
        bonbonDeplace = event.target;
        event.dataTransfer.setData("text/plain", bonbonDeplace.src);
    }

});


zone.addEventListener("dragover", function(event) {
    event.preventDefault();
});

/* Quand on dépose un bonbon */
zone.addEventListener("drop", function(event) {

    event.preventDefault();

    let image;

    /* Si le bonbon existe déjà, on le déplace */
    if (bonbonDeplace !== null) {
        image = bonbonDeplace;
    }

    /* Sinon on crée un nouveau bonbon */
    else {
        image = document.createElement("img");
        image.src = imageChoisie;
        image.className = "decor-pose";
        if (imageChoisie.includes("sapin") ||
    imageChoisie.includes("canne") ||
    imageChoisie.includes("couronne")) {
    image.classList.add("grand");
}
        image.draggable = true;

        zone.appendChild(image);
    }

    /* Trouver la position */
    let position = zone.getBoundingClientRect();

    let x = event.clientX - position.left - zone.clientLeft - 27;
    let y = event.clientY - position.top - zone.clientTop - 27;

    /* Placer l'image */
    image.style.left = x + "px";
    image.style.top = y + "px";

    /* Réinitialiser */
    bonbonDeplace = null;

});

/* Bouton pour effacer tous les bonbons */
bouton.addEventListener("click", function() {

    let images = document.querySelectorAll(".decor-pose");

    images.forEach(function(image) {
        image.remove();
    });

});
