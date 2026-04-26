let musiqueLancee = false;

function surprise() {
    // 1. Lance la musique si ce n'est pas déjà fait
    const musique = document.getElementById("musique-damour");
    if (!musiqueLancee) {
        musique.play().catch(e => console.log("Erreur lecture musique : ", e));
        musique.volume = 0.9; // Volume doux
        musiqueLancee = true;
    }

    // 2. Cache l'instruction "Clique sur le cœur"
    document.getElementById("instruction-message").style.display = "none";
    
    // 3. Le message romantique
    const messageElement = document.getElementById("message");
    const texteRomantique ="Happy Birthday! 🥳🎉         May this new year of your life bring you success, good health, and unforgettable moments. 🎂🎈";
    
    messageElement.innerText = ""; // Vide le message précédent
    
    let i = 0;
    function ecrire() {
        if (i < texteRomantique.length) {
            messageElement.innerHTML += texteRomantique.charAt(i);
            i++;
            setTimeout(ecrire, 90); // Vitesse d'écriture (ralentie un peu pour la lecture)
        } else {
            // 4. Une fois le message terminé, révèle le lieu après un délai
            setTimeout(() => {
                const lieu = document.getElementById("revelation-lieu");
                lieu.style.opacity = "1";
                lieu.style.transform = "translateY(0)"; // Anime le mouvement
            }, 5000); // Apparaît 1.8 seconde après la fin du message
        }
    }
    ecrire();

    // 5. L'explosion de coeurs animés
    for (let j = 0; j < 40; j++) { // Plus de coeurs !
        creerCoeur();
    }
}

function creerCoeur() {
    const coeur = document.createElement("div");
    coeur.classList.add("heart");
    coeur.innerText = "🥳🎉🎈";
    
    // Position de départ aléatoire en bas de l'écran
    coeur.style.left = Math.random() * 100 + "vw";
    coeur.style.bottom = "-5vh";
    
    // Taille et durée d'animation aléatoires
    coeur.style.fontSize = Math.random() * 20 + 20 + "px";
    coeur.style.animationDuration = Math.random() * 3 + 5 + "s"; // Animation plus longue
    
    // Pour que les coeurs ne partent pas tous dans le même axe vertical
    coeur.style.setProperty('--rand-x', (Math.random() - 0.5) * 200); // Décalage horizontal
    
    document.body.appendChild(coeur);
    
    // Supprime le cœur après l'animation pour libérer de la mémoire
    setTimeout(() => {
        coeur.remove();
    }, 20000); // Supprime après 8 secondes (plus long que l'animation)
}