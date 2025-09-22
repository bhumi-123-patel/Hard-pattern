function setup() {
  createCanvas(400, 300);
  background(255);
  
  let rows = 6, cols = 8;
  let spacingX = 50;
  let spacingY = 40;
  
  let specialI = 2;
  let specialJ = 4;
  
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let x = j * spacingX + 30;
      let y = i * spacingY + 30;
      
      if (i === specialI && j === specialJ) {
        fill(0);
        ellipse(x, y, 27, 27); // slightly smaller, hard to spot
      } else {
        fill(0);
        ellipse(x, y, 30, 30);
      }
    }
  }
}
