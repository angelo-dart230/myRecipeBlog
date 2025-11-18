function setup() {
    // Create canvas inside the table cell
    let canvas = createCanvas(250, 250);
}

function draw() {
    background(255);

    // Cookie base
    fill(210, 170, 110);
    ellipse(125, 125, 180, 180);

    // Chocolate chips
    fill(90, 60, 40);
    ellipse(90, 90, 20, 20);
    ellipse(150, 80, 20, 20);
    ellipse(120, 130, 18, 18);
    ellipse(100, 170, 22, 22);
    ellipse(160, 150, 18, 18);
}
