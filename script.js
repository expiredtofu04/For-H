/* =========================================================
   BIRTHDAY WEBSITE — MAIN SCRIPT
   =========================================================

   FLOW:

   INTRO
      ↓
   ENVELOPE
      ↓
   LITTLE NOTE
      ↓
   BIRTHDAY LETTER
      ↓
   PHOTO PUZZLE
      ↓
   SPOTIFY MIXTAPE
      ↓
   ENVELOPE MEMORY GAME
      ↓
   HEARTFELT FINAL LETTER

========================================================= */


/* =========================================================
   CONFIGURATION
========================================================= */

// Spotify playlist
// Replace this with your actual Spotify playlist URL.
const SPOTIFY_PLAYLIST_URL =
  "https://open.spotify.com/playlist/2nC8ODWx2SMbKIDMwV9XQy?si=08219e4d4691486c";

/*
   Puzzle image.

   IMPORTANT:
   If your existing puzzle image has a different path,
   change this one line only.

   Example:
   "assets/us.jpg"
   "assets/couple-photo.png"
*/
const PUZZLE_IMAGE =
  "images/us.jpeg";


/*
   SECOND ENVELOPE GAME SETTINGS
*/

const ENVELOPE_GAME_TIME = 40;
const ENVELOPE_GAME_COUNT = 10;
const ENVELOPE_GAME_CHANCES = 4;


/* =========================================================
   MAIN ELEMENTS
========================================================= */

const scene = document.getElementById("scene");

const seal = document.getElementById("seal");
const continueBtn = document.getElementById("continueBtn");

const letterScreen = document.getElementById("letterScreen");
const enterBtn = document.getElementById("enterBtn");

const birthdayLetterScreen =
  document.getElementById("birthdayLetterScreen");

const writingArea =
  document.getElementById("writingArea");

const writingFeather =
  document.getElementById("writingFeather");

const letterContinueBtn =
  document.getElementById("letterContinueBtn");

const puzzleScreen =
  document.getElementById("puzzleScreen");

const puzzleBoard =
  document.getElementById("puzzleBoard");

const puzzleStartBtn =
  document.getElementById("puzzleStartBtn");

const puzzleStatus =
  document.getElementById("puzzleStatus");

const puzzleSuccess =
  document.getElementById("puzzleSuccess");

const playlistBtn =
  document.getElementById("playlistBtn");

const envelopeStartBtn =
  document.getElementById("envelopeStartBtn");


/* =========================================================
   LOADING SCREEN
========================================================= */

const loadingText =
  document.getElementById("loadingText");

const progressBar =
  document.getElementById("progressBar");

const statusText =
  document.getElementById("statusText");


const loadingMessages = [
  "loading your birthday ♡",
  "gathering a few memories...",
  "adding a little bit of love...",
  "almost ready..."
];

let loadingProgress = 0;
let loadingMessageIndex = 0;


/* =========================================================
   LOADING ANIMATION
========================================================= */

function startLoadingAnimation() {

  let progress = 0;

  const loadingInterval = setInterval(() => {

    progress += 1;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (
      progress % 25 === 0 &&
      loadingMessageIndex < loadingMessages.length - 1
    ) {

      loadingMessageIndex++;

      if (statusText) {
        statusText.textContent =
          loadingMessages[loadingMessageIndex];
      }
    }

    if (progress >= 100) {

      clearInterval(loadingInterval);

      if (loadingText) {
        loadingText.textContent =
          "It's ready for you.";
      }

      if (statusText) {
        statusText.textContent =
          "whenever you're ready ♡";
      }

      if (continueBtn) {
        continueBtn.classList.add("show");
      }
    }

  }, 45);
}


/* Start loading */

startLoadingAnimation();


/* =========================================================
   MUSIC
========================================================= */

const music =
  document.getElementById("backgroundMusic");

const musicControl =
  document.getElementById("musicControl");

const musicButton =
  document.getElementById("musicButton");

const volumeSlider =
  document.getElementById("volumeSlider");


/*
   Your actual music file is:

   music/birthday.mp3

   We explicitly set it here so the old
   background.mp3 path doesn't cause problems.
*/

if (music) {

  music.src = "music/birthday.mp3";

  music.volume = 0.45;
}


/* =========================================================
   MUSIC FUNCTIONS
========================================================= */

function updateMusicUI(isMuted) {

  if (!musicControl || !musicButton) {
    return;
  }

  if (isMuted) {

    musicControl.classList.add("muted");

    musicButton.setAttribute(
      "aria-label",
      "Turn music on"
    );

    musicButton.setAttribute(
      "aria-pressed",
      "false"
    );

  } else {

    musicControl.classList.remove("muted");

    musicButton.setAttribute(
      "aria-label",
      "Turn music off"
    );

    musicButton.setAttribute(
      "aria-pressed",
      "true"
    );
  }
}


/* Fade music in */

function fadeMusicIn() {

  if (!music) {
    return;
  }

  music.volume = 0;

  const targetVolume =
    volumeSlider
      ? Number(volumeSlider.value)
      : 0.45;

  music.play()
    .then(() => {

      updateMusicUI(false);

      let volume = 0;

      const fade = setInterval(() => {

        volume += 0.025;

        if (volume >= targetVolume) {

          volume = targetVolume;
          clearInterval(fade);

        }

        music.volume = volume;

      }, 40);

    })
    .catch(() => {

      /*
         Browser autoplay restrictions may prevent
         playback until the user interacts.

         The envelope button interaction will try again.
      */

      updateMusicUI(true);
    });
}


/* Fade music out */

function fadeMusicOut() {

  if (!music) {
    return;
  }

  let volume = music.volume;

  const fade = setInterval(() => {

    volume -= 0.04;

    if (volume <= 0) {

      volume = 0;

      music.pause();

      clearInterval(fade);

    }

    music.volume = volume;

  }, 35);

  updateMusicUI(true);
}


/* Music button */

if (musicButton) {

  musicButton.addEventListener("click", () => {

    if (!music) {
      return;
    }

    if (music.paused) {

      fadeMusicIn();

    } else {

      fadeMusicOut();

    }

  });
}


/* Volume slider */

if (volumeSlider) {

  volumeSlider.addEventListener("input", () => {

    if (!music) {
      return;
    }

    music.volume =
      Number(volumeSlider.value);

    if (music.volume === 0) {

      updateMusicUI(true);

    } else if (!music.paused) {

      updateMusicUI(false);

    }
  });
}


/* =========================================================
   OPEN ENVELOPE
========================================================= */

if (seal) {

  seal.addEventListener("click", () => {

    /*
       User interaction allows the music to start.
    */

    if (music && music.paused) {
      fadeMusicIn();
    }

    scene.classList.add("opening");

    setTimeout(() => {

      if (letterScreen) {

        letterScreen.classList.add("show");

        letterScreen.setAttribute(
          "aria-hidden",
          "false"
        );
      }

    }, 1100);

  });
}


/* Open button also opens */

if (continueBtn) {

  continueBtn.addEventListener("click", () => {

    if (music && music.paused) {
      fadeMusicIn();
    }

    scene.classList.add("opening");

    setTimeout(() => {

      letterScreen.classList.add("show");

      letterScreen.setAttribute(
        "aria-hidden",
        "false"
      );

    }, 800);

  });
}


/* =========================================================
   FIRST NOTE → BIRTHDAY LETTER
========================================================= */

function openBirthdayLetter() {

  letterScreen.classList.remove("show");

  letterScreen.setAttribute(
    "aria-hidden",
    "true"
  );

  setTimeout(() => {

    birthdayLetterScreen.classList.add(
      "visible"
    );

    birthdayLetterScreen.setAttribute(
      "aria-hidden",
      "false"
    );

    startLetterWriting();

  }, 800);
}


if (enterBtn) {

  enterBtn.addEventListener(
    "click",
    openBirthdayLetter
  );
}


/* =========================================================
   KEYBOARD — PRESS L
========================================================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key.toLowerCase() === "l" &&
      letterScreen.classList.contains("show")
    ) {

      openBirthdayLetter();

    }

  }
);


/* =========================================================
   BIRTHDAY LETTER WRITING ANIMATION
========================================================= */

let writingStarted = false;


function startLetterWriting() {

  if (writingStarted) {
    return;
  }

  writingStarted = true;

  const lines =
    document.querySelectorAll(
      ".writing-line"
    );

  const birthdayPaper =
    document.querySelector(
      ".birthday-paper"
    );

  let lineIndex = 0;


  function positionFeather() {

    if (
      !writingFeather ||
      !birthdayPaper ||
      lineIndex >= lines.length
    ) {
      return;
    }


    const currentLine =
      lines[lineIndex];

    const paperRect =
      birthdayPaper.getBoundingClientRect();

    const lineRect =
      currentLine.getBoundingClientRect();


    /*
       Measure the actual amount of text
       currently visible on this line.

       This makes the feather follow the
       handwriting horizontally instead of
       simply travelling downward.
    */

    const range =
      document.createRange();

    range.selectNodeContents(
      currentLine
    );


    const textRect =
      range.getBoundingClientRect();


    let x =
      textRect.right -
      paperRect.left -
      8;


    /*
       When the line is empty, start at
       the beginning of the line.
    */

    if (
      !currentLine.textContent ||
      currentLine.textContent.length === 0
    ) {

      x =
        lineRect.left -
        paperRect.left;

    }


    /*
       Vertical position follows the
       current writing line.
    */

    const y =
      lineRect.top -
      paperRect.top -
      48;


    writingFeather.style.left =
      `${x}px`;

    writingFeather.style.top =
      `${y}px`;

    writingFeather.style.transform =
      "rotate(-18deg)";

    writingFeather.style.opacity =
      "0.78";

  }


  function moveToNextLine() {

    lineIndex++;


    if (lineIndex >= lines.length) {

      /*
         All writing is finished.
      */

      if (writingFeather) {

        writingFeather.style.opacity =
          "0";

      }


      setTimeout(() => {

        if (letterContinueBtn) {

          letterContinueBtn.classList.add(
            "show"
          );

        }

      }, 700);


      return;

    }


    /*
       Put the feather at the beginning
       of the new line immediately.
    */

    positionFeather();


    /*
       Start writing the new line.
    */

    writeCurrentLine();

  }


  function writeCurrentLine() {

    const currentLine =
      lines[lineIndex];

    const text =
      currentLine.dataset.text || "";


    currentLine.textContent = "";


    let characterIndex = 0;


    /*
       Position the feather at the start
       of the line before writing begins.
    */

    positionFeather();


    function writeCharacter() {

      if (
        characterIndex >= text.length
      ) {

        /*
           Give the reader a tiny pause
           before moving to the next line.
        */

        setTimeout(
          moveToNextLine,
          280
        );

        return;

      }


      /*
         Add exactly ONE character.
      */

      currentLine.textContent +=
        text[characterIndex];


      characterIndex++;


      /*
         Immediately reposition the feather
         after the new character appears.

         Therefore:

         character appears
              ↓
         feather moves
              ↓
         next character appears
              ↓
         feather moves

         This keeps the feather synchronized
         with the actual writing speed.
      */

      positionFeather();


      /*
         Normal characters appear every 42ms.

         Spaces get a slightly longer pause,
         making the movement feel more natural.
      */

      const currentCharacter =
        text[characterIndex - 1];


      const speed =
        currentCharacter === " "
          ? 55
          : 42;


      setTimeout(
        writeCharacter,
        speed
      );

    }


    writeCharacter();

  }


  /*
     Wait for the birthday paper to settle
     before beginning the writing animation.
  */

  setTimeout(() => {

    writeCurrentLine();

  }, 700);

}

/* =========================================================
   LETTER → PUZZLE
========================================================= */

if (letterContinueBtn) {

  letterContinueBtn.addEventListener(
    "click",
    () => {

      birthdayLetterScreen.classList.remove(
        "visible"
      );

      birthdayLetterScreen.setAttribute(
        "aria-hidden",
        "true"
      );

      setTimeout(() => {

        puzzleScreen.classList.add(
          "show"
        );

        puzzleScreen.setAttribute(
          "aria-hidden",
          "false"
        );

        initialisePuzzle();

      }, 850);

    }
  );
}


/* =========================================================
   PHOTO PUZZLE
========================================================= */

const PUZZLE_ROWS = 4;
const PUZZLE_COLS = 3;

let puzzleTiles = [];
let puzzleStarted = false;
let puzzleTimer = 45;
let puzzleInterval = null;
let firstSelectedTile = null;


function createPuzzle() {

  if (!puzzleBoard) {
    return;
  }

  puzzleBoard.innerHTML = "";

  puzzleTiles = [];

  const totalTiles =
    PUZZLE_ROWS * PUZZLE_COLS;


  for (
    let i = 0;
    i < totalTiles;
    i++
  ) {

    const tile =
      document.createElement("button");

    tile.type = "button";

    tile.className =
      "puzzle-tile";

    tile.dataset.correct =
      String(i);


    const row =
      Math.floor(i / PUZZLE_COLS);

    const col =
      i % PUZZLE_COLS;


    tile.style.backgroundImage =
      `url("${PUZZLE_IMAGE}")`;

    tile.style.backgroundSize =
      `${PUZZLE_COLS * 100}% ${PUZZLE_ROWS * 100}%`;

    tile.style.backgroundPosition =
      `${col * 50}% ${row * (100 / 3)}%`;


    tile.addEventListener(
      "click",
      () => selectPuzzleTile(tile)
    );


    puzzleBoard.appendChild(tile);

    puzzleTiles.push(tile);

  }


  shufflePuzzle();

}


/* =========================================================
   PUZZLE SHUFFLE
========================================================= */

function shufflePuzzle() {

  const shuffled =
    [...puzzleTiles];


  do {

    for (
      let i = shuffled.length - 1;
      i > 0;
      i--
    ) {

      const j =
        Math.floor(
          Math.random() * (i + 1)
        );


      [
        shuffled[i],
        shuffled[j]
      ] = [
        shuffled[j],
        shuffled[i]
      ];

    }

  } while (
    shuffled.every(
      (tile, index) =>
        Number(tile.dataset.correct) ===
        index
    )
  );


  shuffled.forEach(
    (tile) =>
      puzzleBoard.appendChild(tile)
  );


  puzzleTiles = shuffled;

}


/* =========================================================
   PUZZLE INITIALISE
========================================================= */

function initialisePuzzle() {

  puzzleStarted = false;

  puzzleTimer = 45;

  firstSelectedTile = null;

  clearInterval(puzzleInterval);


  if (puzzleStatus) {

    puzzleStatus.textContent =
      "Press Start when you're ready. ♡";

  }


  if (puzzleStartBtn) {

    puzzleStartBtn.disabled = false;

    puzzleStartBtn.textContent =
      "Start puzzle ♡";

  }


  if (puzzleSuccess) {

    puzzleSuccess.classList.remove(
      "show"
    );

  }


  createPuzzle();


  const timer =
    document.getElementById(
      "timerValue"
    );


  if (timer) {

    timer.textContent =
      puzzleTimer;

  }

}


/* =========================================================
   PUZZLE START
========================================================= */

if (puzzleStartBtn) {

  puzzleStartBtn.addEventListener(
    "click",
    startPuzzle
  );

}


function startPuzzle() {

  if (puzzleStarted) {
    return;
  }


  puzzleStarted = true;

  puzzleTimer = 45;


  puzzleStartBtn.disabled = true;

  puzzleStartBtn.textContent =
    "Puzzle in progress...";


  if (puzzleStatus) {

    puzzleStatus.textContent =
      "Put us back together. ♡";

  }


  const timer =
    document.getElementById(
      "timerValue"
    );


  puzzleInterval =
    setInterval(() => {

      puzzleTimer--;


      if (timer) {

        timer.textContent =
          puzzleTimer;

      }


      if (puzzleTimer <= 0) {

        clearInterval(
          puzzleInterval
        );

        puzzleStarted = false;


        if (puzzleStatus) {

          puzzleStatus.textContent =
            "Time's up... let's try again. ♡";

        }


        setTimeout(() => {

          initialisePuzzle();

        }, 1000);

      }

    }, 1000);

}


/* =========================================================
   PUZZLE TILE SELECT
========================================================= */

function selectPuzzleTile(tile) {

  if (!puzzleStarted) {
    return;
  }


  /*
     First tile selection
  */

  if (!firstSelectedTile) {

    firstSelectedTile = tile;

    tile.classList.add("selected");

    return;

  }


  /*
     Clicking the same tile again
     cancels the selection.
  */

  if (firstSelectedTile === tile) {

    tile.classList.remove("selected");

    firstSelectedTile = null;

    return;

  }


  /*
     Second tile selected.
     Perform a TRUE swap.
  */

  const firstIndex =
    puzzleTiles.indexOf(firstSelectedTile);

  const secondIndex =
    puzzleTiles.indexOf(tile);


  if (
    firstIndex === -1 ||
    secondIndex === -1
  ) {

    return;

  }


  /*
     Swap the two positions
     inside the puzzle array.
  */

  [
    puzzleTiles[firstIndex],
    puzzleTiles[secondIndex]
  ] = [
    puzzleTiles[secondIndex],
    puzzleTiles[firstIndex]
  ];


  /*
     Rebuild the grid in exactly
     the new array order.
  */

  puzzleTiles.forEach((puzzleTile) => {

    puzzleBoard.appendChild(puzzleTile);

  });


  /*
     Remove selection highlight.
  */

  firstSelectedTile.classList.remove(
    "selected"
  );

  firstSelectedTile = null;


  /*
     Check whether the puzzle
     has been completed.
  */

  checkPuzzleComplete();

}


/* =========================================================
   PUZZLE COMPLETE
========================================================= */

function checkPuzzleComplete() {

  const solved =
    puzzleTiles.every(
      (tile, index) =>
        Number(tile.dataset.correct) ===
        index
    );


  if (!solved) {
    return;
  }


  clearInterval(
    puzzleInterval
  );

  puzzleStarted = false;


  puzzleTiles.forEach(
    (tile) =>
      tile.classList.add(
        "correct"
      )
  );


  if (puzzleStatus) {

    puzzleStatus.textContent =
      "You found us. ♡";

  }


  setTimeout(() => {

    if (puzzleSuccess) {

      puzzleSuccess.classList.add(
        "show"
      );

    }

  }, 700);

}


/* =========================================================
   SPOTIFY + SECOND ENVELOPE GAME
========================================================= */

if (playlistBtn) {

  playlistBtn.addEventListener(
    "click",
    () => {

      /*
         Open Spotify in a NEW TAB.
      */

      window.open(
        SPOTIFY_PLAYLIST_URL,
        "_blank",
        "noopener,noreferrer"
      );


      /*
         Hide puzzle success.
      */

      if (puzzleSuccess) {

        puzzleSuccess.classList.remove("show");

      }


      /*
         Give Spotify a moment to open,
         then transition to the envelope game.
      */

      setTimeout(() => {

        openEnvelopeGame();

      }, 900);

    }
  );

}


/* =========================================================
   SECOND GAME VARIABLES
========================================================= */

let envelopeGameScreen = null;
let envelopeDesk = null;
let envelopeTimerElement = null;
let envelopeChancesElement = null;
let envelopeStatusElement = null;
let envelopeStartButton = null;
let envelopeRestartButton = null;
let envelopeGameFailure = null;
let finalLetterScreen = null;

let envelopeGameTimer = null;

let envelopeTimeLeft =
  ENVELOPE_GAME_TIME;

let envelopeChances =
  ENVELOPE_GAME_CHANCES;

let correctEnvelopeId = null;

let envelopeGameActive = false;
let envelopeGameStarted = false;
let envelopeRoundLocked = false;


/* =========================================================
   CONNECT SECOND GAME

   The second game already exists in index.html.
   Do NOT create a second copy dynamically.
========================================================= */

function createEnvelopeGame() {

  envelopeGameScreen =
    document.getElementById("envelopeGameScreen");

  envelopeDesk =
    document.getElementById("envelopeDesk");


  /*
     IMPORTANT:
     index.html uses these IDs. The old JavaScript was
     looking for envelopeGameTimer / envelopeGameChances,
     which do not exist in the supplied HTML.
  */

  envelopeTimerElement =
    document.getElementById("envelopeTimer");

  envelopeChancesElement =
    document.getElementById("envelopeChances");

  envelopeStatusElement =
    document.getElementById("envelopeGameStatus");

  envelopeStartButton =
    document.getElementById("envelopeStartBtn");

  envelopeRestartButton =
    document.getElementById("envelopeRestartBtn");

  envelopeGameFailure =
    document.getElementById("envelopeGameFailure");

  finalLetterScreen =
    document.getElementById("finalLetterScreen");


  /*
     Begin button.
  */

  if (
    envelopeStartButton &&
    !envelopeStartButton.dataset.bound
  ) {

    envelopeStartButton.dataset.bound = "true";

    envelopeStartButton.addEventListener(
      "click",
      () => beginEnvelopeGame()
    );

  }


  /*
     Manual restart button is available as a safety net,
     although failed rounds also restart automatically.
  */

  if (
    envelopeRestartButton &&
    !envelopeRestartButton.dataset.bound
  ) {

    envelopeRestartButton.dataset.bound = "true";

    envelopeRestartButton.addEventListener(
      "click",
      () => restartEnvelopeGame(
        "A fresh try... choose carefully. ♡",
        true
      )
    );

  }

}


/* =========================================================
   UPDATE CHANCES — FOUR HEARTS
========================================================= */

function updateEnvelopeChancesUI() {

  if (!envelopeChancesElement) {
    return;
  }


  envelopeChancesElement.innerHTML = "";


  for (
    let i = 0;
    i < ENVELOPE_GAME_CHANCES;
    i++
  ) {

    const heart =
      document.createElement("span");

    heart.className = "chance-heart";

    heart.textContent = "♡";


    if (i >= envelopeChances) {

      heart.classList.add("broken");

    }


    envelopeChancesElement.appendChild(
      heart
    );

  }

}


/* =========================================================
   SHOW FAILURE CARD
========================================================= */

function showEnvelopeFailure(message) {

  if (envelopeStatusElement) {

    envelopeStatusElement.textContent =
      message;

  }


  if (envelopeGameFailure) {

    envelopeGameFailure.classList.add("show");


    const heading =
      envelopeGameFailure.querySelector("h3");


    if (heading) {

      heading.textContent =
        message.includes("Time")
          ? "Time ran out. ♡"
          : "That wasn't the one. ♡";

    }

  }

}


/* =========================================================
   HIDE FAILURE CARD
========================================================= */

function hideEnvelopeFailure() {

  if (envelopeGameFailure) {

    envelopeGameFailure.classList.remove("show");

  }

}


/* =========================================================
   OPEN SECOND GAME
========================================================= */

function openEnvelopeGame() {

  createEnvelopeGame();


  /*
     Hide previous puzzle screen only.
     Everything before the second game remains untouched.
  */

  if (puzzleScreen) {

    puzzleScreen.classList.remove("show");

  }


  clearInterval(envelopeGameTimer);


  envelopeTimeLeft =
    ENVELOPE_GAME_TIME;

  envelopeChances =
    ENVELOPE_GAME_CHANCES;

  envelopeGameActive = false;
  envelopeGameStarted = false;
  envelopeRoundLocked = false;


  hideEnvelopeFailure();


  if (finalLetterScreen) {

    finalLetterScreen.classList.remove("show");

  }


  if (envelopeTimerElement) {

    envelopeTimerElement.textContent =
      ENVELOPE_GAME_TIME;

    envelopeTimerElement.classList.remove("danger");

  }


  updateEnvelopeChancesUI();


  if (envelopeStatusElement) {

    envelopeStatusElement.textContent =
      "Choose an envelope. Maybe it's the one. ♡";

  }


  if (envelopeStartButton) {

    envelopeStartButton.classList.remove("hidden");

  }


  if (envelopeDesk) {

    envelopeDesk.classList.remove(
      "finished",
      "shuffling"
    );

  }


  createEnvelopeRound();


  requestAnimationFrame(() => {

    if (envelopeGameScreen) {

      envelopeGameScreen.classList.add("show");

    }

  });

}


/* =========================================================
   CREATE ENVELOPE ROUND

   Ten closed envelopes are created separately.
   Their positions are scattered across the desk without
   allowing them to pile directly on top of one another.
========================================================= */

function createEnvelopeRound() {

  if (!envelopeDesk) {
    return;
  }


  envelopeDesk.innerHTML = "";

  envelopeRoundLocked = false;


  /*
     Pick a new correct envelope for every fresh round.
  */

  correctEnvelopeId =
    Math.floor(
      Math.random() * ENVELOPE_GAME_COUNT
    );


  for (
    let i = 0;
    i < ENVELOPE_GAME_COUNT;
    i++
  ) {

    const envelope =
      document.createElement("button");

    envelope.type = "button";

    envelope.className =
      "game-envelope appear";

    envelope.dataset.id =
      String(i);


    /*
       Use the class names that the current CSS actually
       styles. The old JS used game-envelope-front and
       game-envelope-shadow, which had no matching CSS.
    */

    envelope.innerHTML = `
      <span class="game-envelope-body">

        <span class="game-envelope-paper">
          <span class="paper-secret">♡</span>
        </span>

        <span class="game-envelope-flap"></span>

        <span class="game-envelope-fold-left"></span>
        <span class="game-envelope-fold-right"></span>

        <span class="game-envelope-heart">♡</span>

      </span>
    `;


    envelope.addEventListener(
      "click",
      () => chooseEnvelope(envelope)
    );


    envelopeDesk.appendChild(envelope);

  }


  /*
     Give the browser one frame to calculate the desk size
     before positioning the envelopes.
  */

  requestAnimationFrame(() => {

    shuffleEnvelopePositions(false);

  });


  if (envelopeStatusElement) {

    envelopeStatusElement.textContent =
      envelopeGameStarted
        ? "They've moved... choose carefully. ♡"
        : "Choose an envelope. Maybe it's the one. ♡";

  }

}


/* =========================================================
   RANDOM SCATTER / RESHUFFLE

   The desk is divided into safe placement zones. Each
   envelope receives a random position inside its zone,
   plus a small random rotation. This keeps the arrangement
   messy-looking while preventing direct overlap.
========================================================= */

function shuffleEnvelopePositions(
  animate = true
) {

  if (!envelopeDesk) {
    return;
  }


  const envelopes = [
    ...envelopeDesk.querySelectorAll(
      ".game-envelope"
    )
  ];


  if (!envelopes.length) {
    return;
  }


  if (animate) {

    envelopeDesk.classList.add(
      "shuffling"
    );

  }


  /*
     Shuffle the envelope order.

     The correct envelope keeps the same
     dataset.id, so reshuffling does NOT
     change which envelope is correct.
  */

  for (
    let i = envelopes.length - 1;
    i > 0;
    i--
  ) {

    const j =
      Math.floor(
        Math.random() * (i + 1)
      );


    [
      envelopes[i],
      envelopes[j]
    ] = [
      envelopes[j],
      envelopes[i]
    ];

  }


  /*
     Put the shuffled envelopes back
     into the desk.

     Because the CSS desk is already
     a 5-column × 2-row grid, the
     browser automatically gives every
     envelope a clean organised position.
  */

  envelopes.forEach(
    (envelope, index) => {

      envelopeDesk.appendChild(
        envelope
      );


      /*
         Remove the old random position
         values left behind by the previous
         positioning system.
      */

      envelope.style.left = "";
      envelope.style.top = "";

      envelope.style.gridRow = "";
      envelope.style.gridColumn = "";


      /*
         Keep a VERY small natural rotation.

         This makes them feel like envelopes
         lying on a desk without making the
         arrangement look messy.
      */

      const rotation =
        Math.random() * 3 - 1.5;


      envelope.style.setProperty(
        "--envelope-rotation",
        `${rotation}deg`
      );


      envelope.style.setProperty(
        "--envelope-y",
        "0px"
      );


      /*
         order follows the newly shuffled
         array while the grid itself stays
         perfectly organised.
      */

      envelope.style.order =
        String(index);

    }
  );


  if (animate) {

    setTimeout(() => {

      envelopeDesk.classList.remove(
        "shuffling"
      );

    }, 850);

  }

}


/* =========================================================
   START TIMER
========================================================= */

function startEnvelopeGameTimer() {

  clearInterval(
    envelopeGameTimer
  );


  envelopeTimeLeft =
    ENVELOPE_GAME_TIME;


  if (envelopeTimerElement) {

    envelopeTimerElement.textContent =
      envelopeTimeLeft;

    envelopeTimerElement.classList.remove(
      "danger"
    );

  }


  envelopeGameTimer =
    setInterval(() => {

      if (!envelopeGameActive) {

        clearInterval(
          envelopeGameTimer
        );

        return;

      }


      envelopeTimeLeft--;


      if (envelopeTimerElement) {

        envelopeTimerElement.textContent =
          envelopeTimeLeft;

      }


      if (
        envelopeTimeLeft <= 5 &&
        envelopeTimerElement
      ) {

        envelopeTimerElement.classList.add(
          "danger"
        );

      }


      if (envelopeTimeLeft <= 0) {

        clearInterval(
          envelopeGameTimer
        );

        envelopeGameActive = false;


        restartEnvelopeGame(
          "Time's up... let's try again. ♡"
        );

      }

    }, 1000);

}


/* =========================================================
   BEGIN GAME
========================================================= */

function beginEnvelopeGame() {

  if (envelopeGameStarted) {
    return;
  }


  envelopeGameStarted = true;

  envelopeGameActive = true;


  envelopeTimeLeft =
    ENVELOPE_GAME_TIME;

  envelopeChances =
    ENVELOPE_GAME_CHANCES;


  if (envelopeStartButton) {

    envelopeStartButton.classList.add(
      "hidden"
    );

  }


  if (envelopeTimerElement) {

    envelopeTimerElement.textContent =
      envelopeTimeLeft;

    envelopeTimerElement.classList.remove(
      "danger"
    );

  }


  updateEnvelopeChancesUI();


  if (envelopeStatusElement) {

    envelopeStatusElement.textContent =
      "The clock is ticking... find the one meant for you. ♡";

  }


  startEnvelopeGameTimer();

}


/* =========================================================
   BREAK ONE HEART
========================================================= */

function breakEnvelopeHeart() {

  if (!envelopeChancesElement) {
    return;
  }


  const hearts =
    envelopeChancesElement.querySelectorAll(
      ".chance-heart"
    );


  const heart =
    hearts[envelopeChances];


  if (heart) {

    heart.classList.remove(
      "broken"
    );

    heart.classList.add(
      "breaking"
    );


    setTimeout(() => {

      heart.classList.remove(
        "breaking"
      );

      heart.classList.add(
        "broken"
      );

    }, 500);

  }

}


/* =========================================================
   CHOOSE ENVELOPE
========================================================= */

function chooseEnvelope(envelope) {

  if (envelopeRoundLocked) {
    return;
  }


  /*
     Allow the first envelope click to start the game too.
     This means the Begin button is optional rather than
     blocking the player from playing.
  */

  if (!envelopeGameStarted) {

    beginEnvelopeGame();

  }


  if (!envelopeGameActive) {
    return;
  }


  if (envelope.disabled) {
    return;
  }


  envelopeRoundLocked = true;

  envelope.disabled = true;


  const selectedId =
    Number(envelope.dataset.id);


  /* =====================================================
     CORRECT ENVELOPE
  ===================================================== */

  if (
    selectedId === correctEnvelopeId
  ) {

    envelopeGameActive = false;

    clearInterval(
      envelopeGameTimer
    );


    if (envelopeStatusElement) {

      envelopeStatusElement.textContent =
        "You found the one meant for you. ♡";

    }


    envelope.classList.add(
      "correct-choice"
    );


    /* Fade the other envelopes away. */

    envelopeDesk
      ?.querySelectorAll(
        ".game-envelope:not(.correct-choice)"
      )
      .forEach((other) => {

        other.classList.add(
          "fade-away"
        );

      });


    /* Open the winning envelope after it rises. */

    setTimeout(() => {

      envelope.classList.add(
        "opening"
      );

    }, 620);


    setTimeout(() => {

      showFinalBirthdayLetter();

    }, 1200);


    return;

  }


  /* =====================================================
     WRONG ENVELOPE
  ===================================================== */

  envelope.classList.add(
    "wrong-choice"
  );


  envelopeChances--;


  breakEnvelopeHeart();

  updateEnvelopeChancesUI();


  if (envelopeStatusElement) {

    envelopeStatusElement.textContent =
      "Nope... that's not the one. ♡";

  }


  setTimeout(() => {

    envelope.classList.add(
      "disappearing"
    );

  }, 430);


  setTimeout(() => {

    envelope.remove();


    if (envelopeChances <= 0) {

      restartEnvelopeGame(
        "Out of chances... let's try again. ♡"
      );

      return;

    }


    envelopeRoundLocked = false;


    /*
       Move the remaining envelopes into a completely
       different scattered arrangement.
    */

    shuffleEnvelopePositions(true);


    setTimeout(() => {

      if (
        envelopeGameActive &&
        envelopeStatusElement
      ) {

        envelopeStatusElement.textContent =
          "They've moved... choose carefully. ♡";

      }

    }, 180);

  }, 650);

}


/* =========================================================
   RESTART SECOND GAME

   Failed rounds restart automatically. The player can also
   use the visible Try again button during the failure card.
========================================================= */

function restartEnvelopeGame(
  message = "Almost... let's try again. ♡",
  immediate = false
) {

  envelopeGameActive = false;

  envelopeGameStarted = false;

  envelopeRoundLocked = true;


  clearInterval(
    envelopeGameTimer
  );


  showEnvelopeFailure(
    message
  );


  const restartDelay =
    immediate
      ? 0
      : 1300;


  setTimeout(() => {

    hideEnvelopeFailure();


    envelopeTimeLeft =
      ENVELOPE_GAME_TIME;

    envelopeChances =
      ENVELOPE_GAME_CHANCES;


    envelopeGameStarted = false;

    envelopeGameActive = false;

    envelopeRoundLocked = false;


    if (envelopeTimerElement) {

      envelopeTimerElement.textContent =
        envelopeTimeLeft;

      envelopeTimerElement.classList.remove(
        "danger"
      );

    }


    updateEnvelopeChancesUI();


    if (envelopeStartButton) {

      envelopeStartButton.classList.remove(
        "hidden"
      );

    }


    createEnvelopeRound();


    if (envelopeStatusElement) {

      envelopeStatusElement.textContent =
        "A fresh try... choose an envelope to begin. ♡";

    }

  }, restartDelay);

}


/* =========================================================
   FINAL HEARTFELT LETTER

   The final letter already exists in index.html as
   #finalLetterScreen. Use that existing screen instead of
   creating another letter inside the envelope game.
========================================================= */

function showFinalBirthdayLetter() {

  envelopeGameActive = false;

  envelopeGameStarted = false;

  envelopeRoundLocked = true;


  clearInterval(
    envelopeGameTimer
  );


  if (envelopeDesk) {

    envelopeDesk.classList.add(
      "finished"
    );

  }


  if (envelopeGameScreen) {

    envelopeGameScreen.classList.add(
      "winning"
    );

  }


  if (finalLetterScreen) {

    finalLetterScreen.classList.add(
      "show"
    );

  }

}


/* =========================================================
   CLEANUP
========================================================= */

window.addEventListener(
  "beforeunload",
  () => {

    clearInterval(
      puzzleInterval
    );

    clearInterval(
      envelopeGameTimer
    );

  }
);