(function cpsEspaceGame() {

    // ---- ELEMENTS ----
    const reactDiv = document.querySelector('.reactTest');
    const cpsDiv = document.querySelector('.cpsTest');
    const cpsEspaceDiv = document.querySelector('.cpsTestEspace');

    const scoreLabel = document.getElementById('cpsScoreEspace');
    const timeLabel = document.getElementById('cpsTimeEspace');
    const cpsLabel = document.getElementById('cpsEspace_s');

    const time10 = document.querySelectorAll('.boxChoixEspace-10');
    const time30 = document.querySelectorAll('.boxChoixEspace-30');
    const time60 = document.querySelectorAll('.boxChoixEspace-60');

    const choixEspace = document.getElementById('cps_espace_choix');
    const spaceBtn = document.getElementById('spaceBar');

    // ---- GAME STATE ----
    let score = 0;
    let gameStarted = false;
    let gameEnded = false;
    let isResetting = false;
    let GAME_DURATION = 10;
    let startTime = 0;
    let endTimeout = null;
    let espaceModeActive = false;

    // ---- AUDIO ----
    let audioCtx = null;
    let clickBuffer = null;

    async function initAudio() {
        if (audioCtx) return;
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const res = await fetch("sounds/click.mp3");
        const buffer = await res.arrayBuffer();
        clickBuffer = await audioCtx.decodeAudioData(buffer);
    }

    function playSound() {
        if (!audioCtx || !clickBuffer) return;
        if (audioCtx.state === "suspended") audioCtx.resume();

        const source = audioCtx.createBufferSource();
        const gain = audioCtx.createGain();
        source.buffer = clickBuffer;
        gain.gain.value = 0.25;

        source.connect(gain).connect(audioCtx.destination);
        source.start(0);
    }

    // ---- RESET ----
    function resetGame() {
        clearTimeout(endTimeout);
        score = 0;
        gameStarted = false;
        gameEnded = false;
        isResetting = false;

        scoreLabel.value = "Score : 0";
        timeLabel.value = "Durée : " + GAME_DURATION + " sec";
        cpsLabel.value = "Clique/s : 0";
    }

    function resetAfterDelay() {
        if (isResetting) return;
        isResetting = true;
        setTimeout(resetGame, 2000);
    }

    // ---- UI UPDATE ----
    function updateTime() {
        if (!gameStarted) return;
        const elapsed = (Date.now() - startTime) / 1000;
        const remain = Math.max(0, GAME_DURATION - elapsed).toFixed(1);
        timeLabel.value = "Durée : " + remain + " sec";
    }

    function updateCps() {
        if (!gameStarted) return;
        const elapsed = Math.max((Date.now() - startTime) / 1000, 0.1);
        cpsLabel.value = "Clique/s : " + (score / elapsed).toFixed(2);
    }

    // ---- END GAME ----
    function endGame() {
        gameEnded = true;
        scoreLabel.value = "Score final : " + score;
        resetAfterDelay();
    }

    // ---- REGISTER HIT ----
    async function registerHit() {
        if (!espaceModeActive || gameEnded || isResetting) return;

        await initAudio();

        if (!gameStarted) {
            gameStarted = true;
            startTime = Date.now();
            endTimeout = setTimeout(endGame, GAME_DURATION * 1000);
        }

        score++;
        scoreLabel.value = "Score : " + score;
        playSound();
        if (navigator.vibrate) navigator.vibrate(5);
    }

    // ---- KEYBOARD ----
    document.addEventListener('keydown', (e) => {
        if (e.code !== "Space") return;
        e.preventDefault();
        registerHit();
    });

    // ---- MOBILE TAP / CLICK ----
    spaceBtn.addEventListener('click', registerHit);
    spaceBtn.addEventListener('touchstart', (e) => { e.preventDefault(); registerHit(); });

    cpsEspaceDiv.addEventListener('touchstart', (e) => {
        if (!espaceModeActive) return;
        e.preventDefault();
        registerHit();
    });

    cpsEspaceDiv.addEventListener('click', (e) => {
        if (!espaceModeActive) return;
        registerHit();
    });

    // ---- TIME BUTTONS ----
    function setTime(t) {
        if (gameStarted) return;
        GAME_DURATION = t;
        timeLabel.value = "Durée : " + t + " sec";
    }

    time10.forEach(b => b.addEventListener('click', () => setTime(10)));
    time30.forEach(b => b.addEventListener('click', () => setTime(30)));
    time60.forEach(b => b.addEventListener('click', () => setTime(60)));

    // ---- LOOP ----
    function loop() {
        if (gameStarted && !gameEnded) {
            updateTime();
            updateCps();
        }
        requestAnimationFrame(loop);
    }
    loop();

    // ---- TOGGLE GAME ----
    cpsEspaceDiv.style.visibility = 'hidden';

    choixEspace.addEventListener('click', () => {
        resetGame();
        espaceModeActive = true;

        cpsEspaceDiv.style.visibility = 'visible';
        cpsDiv.style.visibility = 'hidden';
        reactDiv.style.visibility = 'hidden';

        // 🔹 focus sur le bouton espace pour PC
        spaceBtn.focus();
    });

})();