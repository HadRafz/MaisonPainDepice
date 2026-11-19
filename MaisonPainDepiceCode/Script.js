
/*éléments */
const bonbons = document.querySelectorAll(".decor");
const zone = document.getElementById("zone-maison");
const bouton = document.getElementById("btn-effacer");

/* Enregistrer l'image du bonbon choisi */
let imageChoisie = "";

/* Quand on commence à glisser un bonbon */
bonbons.forEach(function(bonbon) {

    bonbon.addEventListener("dragstart", function() {
        imageChoisie = bonbon.src;
    });

});

/* Permet de déposer les bonbons sur la maison */
zone.addEventListener("dragover", function(event) {
    event.preventDefault();
});

/* Quand on dépose un bonbon */
zone.addEventListener("drop", function(event) {

    event.preventDefault();

    /* Créer une nouvelle image */
    let image = document.createElement("img");

    image.src = imageChoisie;
    image.className = "decor-pose";

    /* Trouver la position du bonbon */
    let position = zone.getBoundingClientRect();

    let x = event.clientX - position.left - zone.clientLeft - 27;
    let y = event.clientY - position.top - zone.clientTop - 27;

    /* Placer le bonbon à l'endroit choisi */
    image.style.left = x + "px";
    image.style.top = y + "px";

    /* Ajouter le bonbon dans la zone */
    zone.appendChild(image);

});

/* Bouton pour effacer tous les bonbons */
bouton.addEventListener("click", function() {

    let images = document.querySelectorAll(".decor-pose");

    images.forEach(function(image) {
        image.remove();
    });

});
