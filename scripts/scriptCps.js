(function cpsGame() {

    const reactDiv = document.querySelector('.reactTest');
    const cpsEspaceDiv = document.querySelector('.cpsTestEspace');
    const cpsDiv = document.querySelector('.cpsTest');
    const zonesTape = document.querySelectorAll('.cps');
    const scoreLabel = document.getElementById('cpsScore');
    const timeLabel = document.getElementById('cpsTime');
    const cpsLabel = document.getElementById('cpsClique_s');

    const time10 = document.querySelectorAll('.boxChoix-10');
    const time30 = document.querySelectorAll('.boxChoix-30');
    const time60 = document.querySelectorAll('.boxChoix-60');

    const cpsChoise = document.getElementById('cps_Choix');

    cpsDiv.style.visibility = 'visible';
    reactDiv.style.visibility = 'hidden';
    cpsEspaceDiv.style.visibility = 'hidden';

    let score = 0;
    let gameStarted = false;
    let gameEnded = false;
    let isResetting = false;
    let GAME_DURATION = 10;
    let startTime = 0;
    let endGameTimeout = null;

    // ---- RESET ----
    function resetCpsGame() {
        clearTimeout(endGameTimeout);
        gameEnded = false;
        gameStarted = false;
        isResetting = false;
        score = 0;

        scoreLabel.value = "Score : 0";
        timeLabel.value = "Durée : " + GAME_DURATION + " sec";
        cpsLabel.value = "Clique/s : 0";

        zonesTape.forEach(zone => {
            zone.style.pointerEvents = "auto";
            zone.style.opacity = "1";
        });
    }

    function resetCpsGameAfterDelay() {
        if (isResetting) return;
        isResetting = true;
        setTimeout(resetCpsGame, 2000);
    }

    // ---- UI ----
    function refreshScore() { scoreLabel.value = "Score : " + score; }
    function refreshTime() {
        if (!gameStarted) return;
        const elapsed = (Date.now() - startTime) / 1000;
        const remaining = Math.max(0, GAME_DURATION - elapsed).toFixed(1);
        timeLabel.value = "Durée : " + remaining + " sec";
    }
    function refreshCps() {
        if (!gameStarted) return;
        const elapsed = (Date.now() - startTime) / 1000;
        cpsLabel.value = "Clique/s : " + (score / elapsed).toFixed(2);
    }

    // ---- GAME END ----
    function endCpsGame() {
        gameEnded = true;
        scoreLabel.value = "Score final : " + score;

        zonesTape.forEach(zone => {
            zone.style.pointerEvents = "none";
            zone.style.opacity = "0.5";
        });

        resetCpsGameAfterDelay();
    }

    // ---- TIME CHOICE ----
    function setTime(seconds) {
        if (gameStarted) return;
        GAME_DURATION = seconds;
        timeLabel.value = "Durée : " + seconds + " sec";
    }

    time10.forEach(btn => btn.addEventListener('click', () => setTime(10)));
    time30.forEach(btn => btn.addEventListener('click', () => setTime(30)));
    time60.forEach(btn => btn.addEventListener('click', () => setTime(60)));

    // ---- CLICKS ----
    zonesTape.forEach(zone => {
        zone.addEventListener('click', () => {
            if (gameEnded || isResetting) return;

            if (!gameStarted) {
                gameStarted = true;
                startTime = Date.now();
                clearTimeout(endGameTimeout);
                endGameTimeout = setTimeout(endCpsGame, GAME_DURATION * 1000);
            }

            score++;
            refreshScore();
        });
    });

    // ---- LOOP ----
    function gameLoop() {
        if (gameStarted && !gameEnded) {
            refreshTime();
            refreshCps();
        }
        requestAnimationFrame(gameLoop);
    }
    gameLoop();

    // ---- TOGGLE ----
    cpsDiv.style.visibility = 'visible';
    cpsChoise.addEventListener('click', () => {
        resetCpsGame();
        cpsDiv.style.visibility = 'visible';
        reactDiv.style.visibility = 'hidden';
        cpsEspaceDiv.style.visibility = 'hidden';
        espaceModeActive = false;
        timeLabel.value = "Durée : " + GAME_DURATION + " sec";
        cpsLabel.value = "Clique/s : 0";
    });

})();

