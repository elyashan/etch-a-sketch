const bodyElement = document.querySelector("body");
bodyElement.style.display = "flex";
bodyElement.style.justifyContent = "center";
bodyElement.style.alignItems = "center";
bodyElement.style.flexDirection = "column";

const button = document.createElement("button");
bodyElement.prepend(button);
button.textContent = "Num of squares";
let numSquares = 8;
const containerDiv = document.querySelector(".container");
button.addEventListener("click", () => {
  numSquares = Number(prompt("How many squares do you want to see?"));
  createSquares(containerDiv, numSquares);
});

function createSquares(container, gridSize = 8) {
  container.innerHTML = "";
  container.style.display = "flex";
  container.style.flexWrap = "wrap";
  container.style.width = "600px";
  container.style.alignItems = "flex-start";
  container.style.alignContent = "center";

  const marginSize = 1;

  const percentage = 100 / gridSize;
  const totalSquares = gridSize * gridSize;
  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div");
    square.style.width = `calc(${percentage}% - ${marginSize * 2}px)`;
    square.style.flex = "0 0 auto";
    square.style.backgroundColor = "yellow";
    square.style.margin = `${marginSize}px`;
    square.style.aspectRatio = "1/1";
    square.style.boxSizing = "border-box";
    square.style.border = "1px solid red";
    let opacity = 1;
    square.addEventListener("mouseenter", () => {
      let r = Math.floor(Math.random() * 256);
      let g = Math.floor(Math.random() * 256);
      let b = Math.floor(Math.random() * 256);
      opacity -= 0.1;
      square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      square.style.opacity = `${opacity}`;
    });
    container.appendChild(square);
  }
}
createSquares(containerDiv, numSquares);
