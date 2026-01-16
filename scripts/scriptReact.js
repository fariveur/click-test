(function reactionGame() {

    const cpsEspaceDiv = document.querySelector('.cpsTestEspace');
    const reactDiv = document.querySelector('.reactTest');
    const reactZone = document.getElementById('reactZone');
    const actualTimeLabel = document.getElementById('actualiTime'); 
    const bestLabel = document.getElementById('bestTime');
    const helpLabel = document.getElementById('helpLabel');

    const reactChoise = document.getElementById('reaction_test_Choix');
    const cpsDiv = document.querySelector('.cpsTest');

    let bestTime = null;
    let startTime = 0;
    let waitingForGreen = false;
    let gameStarted = false;
    let greenTimeout = null;

    // ---- RESET ----
    function resetReactionGame() {
        clearTimeout(greenTimeout);
        waitingForGreen = false;
        gameStarted = false;

        reactZone.classList.remove("green");
        reactZone.classList.remove("red");

        actualTimeLabel.value = "Temps : ";
        helpLabel.value = "Cliquez pour commencer !";
    }

    // ---- COLORS ----
    function swapToRed() {
        reactZone.classList.add("red");
        helpLabel.value = "Préparez-vous...";
    }

    function swapToGreen() {
        reactZone.classList.remove("red");
        reactZone.classList.add("green");
        startTime = Date.now();
        waitingForGreen = true;
        helpLabel.value = "Cliquez maintenant !";
    }

    // ---- CLICK ----
    reactZone.addEventListener('click', () => {

        if (!gameStarted) {
            // Premier clic pour démarrer le tour
            gameStarted = true;
            swapToRed();
            greenTimeout = setTimeout(
                swapToGreen,
                Math.random() * 3000 + 1000
            );
            return;
        }

        if (!waitingForGreen) {
            // Clic trop tôt
            helpLabel.value = "Trop tôt ! Cliquez pour recommencer.";
            gameStarted = false;
            clearTimeout(greenTimeout);
            reactZone.classList.remove("red");
            return;
        }

        // Clic valide
        const reactionTime = Date.now() - startTime;
        actualTimeLabel.value = "Temps : " + reactionTime + " ms";

        if (!bestTime || reactionTime < bestTime) {
            bestTime = reactionTime;
            bestLabel.value = "Meilleur temps : " + bestTime + " ms";
        }

        // Le jeu attend maintenant un nouveau clic pour recommencer
        helpLabel.value = "Cliquez pour commencer !";
        gameStarted = false;
        waitingForGreen = false;
        reactZone.classList.remove("green");
    });

    // ---- TOGGLE ----
    reactDiv.style.visibility = 'hidden';
    reactChoise.addEventListener('click', () => {
        reactDiv.style.visibility = 'visible';
        cpsDiv.style.visibility = 'hidden';
        cpsEspaceDiv.style.visibility = 'hidden';
        espaceModeActive = false;
    });

})();