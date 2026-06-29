const gridContainer = document.getElementById("grid-container");
const clearBtn = document.getElementById("clear-btn");
const resizeBtn = document.getElementById("resize-btn");

function createGrid(size) {
  gridContainer.innerHTML = "";

  // total container is 600px, so each cell's size is 600 / size
  const cellSize = 600 / size; 

  for (let i = 0; i < size * size; i++) {
    const cell = document.createElement("div");
    cell.classList.add("grid-cell");

    // for flexbox layout, we set the width and height of each cell
    cell.style.width = `${cellSize}px`;
    cell.style.height = `${cellSize}px`;

    cell.addEventListener("mouseover", () => {
      cell.style.backgroundColor = "black";
    });

    gridContainer.appendChild(cell);
  }
}

clearBtn.addEventListener("click", () => {
  const cells = document.querySelectorAll(".grid-cell");
  cells.forEach(cell => cell.style.backgroundColor = "");
});

resizeBtn.addEventListener("click", () => {
  let newSize = parseInt(prompt("Enter new grid size (max 100):"));
  if (newSize && newSize > 0 && newSize <= 100) {
    createGrid(newSize);
  } else {
    alert("Invalid size.");
  }
});

createGrid(16);
