(function () {
  const boardElement = document.getElementById("board");
  const statusText = document.getElementById("status-text");
  const currentPlayerBadge = document.getElementById("current-player");
  const btnNewRound = document.getElementById("btn-new-round");
  const btnResetScores = document.getElementById("btn-reset-scores");
  const scoreXEl = document.getElementById("score-x");
  const scoreOEl = document.getElementById("score-o");
  const scoreDrawEl = document.getElementById("score-draw");

  // Game state
  /** @type {("X"|"O"|null)[]} */
  let cells = Array(9).fill(null);
  /** @type {"X"|"O"} */
  let currentPlayer = "X";
  let gameOver = false;

  const scores = {
    X: 0,
    O: 0,
    D: 0, // draws
  };

  const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function init() {
    bindEvents();
    renderBoard();
    updateUI();
  }

  function bindEvents() {
    boardElement.addEventListener("click", onBoardClick);
    btnNewRound.addEventListener("click", newRound);
    btnResetScores.addEventListener("click", resetScores);
  }

  function onBoardClick(event) {
    if (gameOver) return;
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.classList.contains("cell")) return;
    const index = Number(target.getAttribute("data-index"));
    if (Number.isNaN(index)) return;
    if (cells[index] !== null) return;

    makeMove(index);
  }

  function makeMove(index) {
    cells[index] = currentPlayer;
    renderBoard();

    const winInfo = getWinInfo();
    if (winInfo) {
      handleWin(winInfo.player, winInfo.line);
      return;
    }

    if (isDraw()) {
      handleDraw();
      return;
    }

    togglePlayer();
    updateUI();
  }

  function renderBoard() {
    const buttons = /** @type {NodeListOf<HTMLButtonElement>} */ (
      boardElement.querySelectorAll(".cell")
    );
    buttons.forEach((btn, idx) => {
      btn.textContent = cells[idx] ? String(cells[idx]) : "";
      btn.disabled = !!cells[idx] || gameOver;
      btn.classList.remove("win");
    });
  }

  function updateUI() {
    currentPlayerBadge.textContent = currentPlayer;
    statusText.textContent = `Player ${currentPlayer}, it's your turn.`;
    scoreXEl.textContent = String(scores.X);
    scoreOEl.textContent = String(scores.O);
    scoreDrawEl.textContent = String(scores.D);
  }

  function togglePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }

  function getWinInfo() {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      const va = cells[a];
      if (va && va === cells[b] && va === cells[c]) {
        return { player: va, line };
      }
    }
    return null;
  }

  function isDraw() {
    return cells.every((v) => v !== null);
  }

  function handleWin(player, line) {
    gameOver = true;
    line.forEach((i) => {
      const btn = boardElement.querySelector(`.cell[data-index="${i}"]`);
      if (btn) btn.classList.add("win");
    });
    scores[player] += 1;
    statusText.textContent = `Player ${player} wins! Start a new round.`;
    renderBoard();
    updateUI();
  }

  function handleDraw() {
    gameOver = true;
    scores.D += 1;
    statusText.textContent = "It's a draw! Start a new round.";
    renderBoard();
    updateUI();
  }

  function newRound() {
    cells = Array(9).fill(null);
    gameOver = false;
    // Alternate who starts each round for fairness
    togglePlayer();
    renderBoard();
    updateUI();
    statusText.textContent = `New round. Player ${currentPlayer} starts.`;
  }

  function resetScores() {
    scores.X = 0;
    scores.O = 0;
    scores.D = 0;
    cells = Array(9).fill(null);
    gameOver = false;
    currentPlayer = "X";
    renderBoard();
    updateUI();
    statusText.textContent = "Scores reset. Player X starts.";
  }

  init();
})();


