
var rows = 3;
var columns = 3;

var currTile;
var otherTiles;

var turns = 0;
var isSolved = false;

//var imgOrder = ["1","2","3","4","5","6","7","8","9"];
var correctOrder = ["1.png", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png", "8.png", "9.png"];
var imgOrder = ["3","5","2","8","1","4","6","7","9"];

window.onload = function() {
    for (let r=0; r < rows; r++) {
        for (let c=0; c < columns; c++) {

            let tile = document.createElement("img");
            tile.id = r.toString() + "-" + c.toString();
            tile.src = imgOrder.shift() + ".png";

            tile.addEventListener("dragstart", dragStart);
            tile.addEventListener("dragover", dragOver);
            tile.addEventListener("dragenter", dragEnter);
            tile.addEventListener("dragleave", dragLeave);
            tile.addEventListener("drop", dragDrop);
            tile.addEventListener("dragend", dragEnd);

            tile.addEventListener("click", function () {
                if (isSolved) return;
                const emptyTile = getEmptyTile();
                swapTiles(this, emptyTile);
                });

            document.getElementById("board").append(tile);
        }
    }
}

function dragStart() {
    currTile = this;
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
}

function dragLeave(e) {

}

function dragDrop() {
    otherTiles = this;
}

function dragEnd() {
    if (!otherTiles.src.includes("9.png")) {
        return;
    }

    let currCoords = currTile.id.split("-");
    let r = parseInt(currCoords[0]);
    let c = parseInt(currCoords[1]);

    let otherCoords = otherTiles.id.split("-");
    let r2 = parseInt(otherCoords[0]);
    let c2 = parseInt(otherCoords[1]);

    let moveLeft = r ==r2 && c2 == c-1;
    let moveRight = r == r2 && c2 ==c+1;

    let moveUp = c == c2 && r2 == r-1;
    let moveDown = c == c2 && r2 ==r+1;

    let isAdjacent = moveLeft || moveRight || moveUp || moveDown;

    if (isAdjacent) {
        let currImg = currTile.src;
        let otherImg = otherTiles.src;

        currTile.src = otherImg;
        otherTiles.src = currImg;

        turns += 1;
        document.getElementById("turns").innerText = turns;

        checkWin();
    }
    otherTiles = null;
}

function checkWin() {
  const tiles = document.querySelectorAll("#board img");

  for (let i = 0; i < tiles.length; i++) {
    
    const fileName = tiles[i].getAttribute("src").split("/").pop();
    if (fileName !== correctOrder[i]) {
      return; 
    }
  }

  isSolved = true;

  tiles.forEach((tile) => {
    tile.draggable = false;
  });
  document.getElementById("board").classList.add("locked");

  const winMessage = document.getElementById("win-message");
  winMessage.textContent = "Quý khán giả đã hoàn thành Minigame! Hãy chụp màn hình và để lại bình luận ở bài đăng gốc để có cơ hội nhận phần thưởng nhé!";
  winMessage.style.display = "block";
}

function getEmptyTile() {
  return [...document.querySelectorAll("#board img")].find((img) =>
    img.getAttribute("src").split("/").pop() === "9.png"
  );
}

function areAdjacent(tileA, tileB) {
  const [r, c] = tileA.id.split("-").map(Number);
  const [r2, c2] = tileB.id.split("-").map(Number);
  return (
    (r === r2 && Math.abs(c - c2) === 1) ||
    (c === c2 && Math.abs(r - r2) === 1)
  );
}

function swapTiles(tileA, tileB) {
  if (isSolved || !tileA || !tileB || tileA === tileB) return;

  const fileA = tileA.getAttribute("src").split("/").pop();
  const fileB = tileB.getAttribute("src").split("/").pop();

  if (fileB !== "9.png" || !areAdjacent(tileA, tileB)) return;

  const tempSrc = tileA.src;
  tileA.src = tileB.src;
  tileB.src = tempSrc;

  turns += 1;
  document.getElementById("turns").innerText = turns;
  checkWin();
}
