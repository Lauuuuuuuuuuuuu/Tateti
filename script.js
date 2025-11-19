// ----- VARIABLES PRINCIPALES -----
const cells = document.querySelectorAll(".cell");          
const statusText = document.getElementById("status");      
const resetBtn = document.getElementById("resetBtn");      

// Tablero representado como array de 9 posiciones
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; // empieza X
let gameActive = true;   // indica si el juego sigue

// Todas las combinaciones ganadoras (índices del array)
const winningConditions = [
  [0, 1, 2], // filas
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // columnas
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonales
  [2, 4, 6]
];

// ----- FUNCIONES -----

// Actualiza el texto del estado arriba del tablero
function updateStatus(message) {
  statusText.textContent = message;
}

// Maneja el click en una casilla
function handleCellClick(e) {
  const cell = e.target;                        // la casilla clickeada
  const index = cell.getAttribute("data-index"); // posición en el array

  // si el juego terminó o la casilla ya está ocupada, no hago nada
  if (!gameActive || board[index] !== "") return;

  // Actualizo el array y el contenido visual
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // clase "x" o "o"

  // Reviso si alguien ganó o si hay empate
  if (checkWin()) {
    updateStatus(`Ganó el jugador ${currentPlayer} `);
    gameActive = false;
    disableCells();
  } else if (isDraw()) {
    updateStatus("Empate ");
    gameActive = false;
  } else {
    // Cambio de jugador
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`Turno del jugador ${currentPlayer}`);
  }
}

// Revisa si hay una combinación ganadora
function checkWin() {
  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (
      board[a] !== "" &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return true;
    }
  }
  return false;
}

// Revisa si el tablero está lleno y nadie ganó
function isDraw() {
  return board.every(cell => cell !== "");
}

// Deshabilita las casillas (solo visualmente para que se note)
function disableCells() {
  cells.forEach(c => c.classList.add("disabled"));
}

// Habilita las casillas (al reiniciar)
function enableCells() {
  cells.forEach(c => c.classList.remove("disabled"));
}

// Reinicia el juego
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o");
  });

  enableCells();
  updateStatus(`Turno del jugador ${currentPlayer}`);
}

// ----- EVENTOS -----
cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);

// Mensaje inicial
updateStatus(`Turno del jugador ${currentPlayer}`);
