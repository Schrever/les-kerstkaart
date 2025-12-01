const canvas = document.getElementById("canvas");
const g = canvas.getContext("2d");

function RandomNumb(max) {
    return Math.floor(Math.random() * max);
}

function BG() {
    g.fillStyle = "rgba(113, 66, 255, 1)";
    g.beginPath();
    g.strokeStyle = "rgba(96, 43, 255, 1)";
    g.lineTo(0, 0);
    g.lineTo(0, 600);
    g.lineTo(800, 600);
    g.lineTo(800, 0);
    g.stroke();
    g.fill();
}

function Floor() {
    g.fillStyle = "rgba(123, 123, 123, 1)";
    g.beginPath();
    g.strokeStyle = "rgba(147, 147, 147, 1)";
    g.lineTo(0, 450);
    g.lineTo(800, 385);
    g.lineTo(800, 1000);
    g.lineTo(0, 1000);
    g.stroke();
    g.fill();
}

function Floor1() {
    g.fillStyle = "rgba(194, 194, 194, 1)";
    g.beginPath();
    g.strokeStyle = "rgba(147, 147, 147, 1)";
    g.lineTo(0, 400);
    g.lineTo(800, 485);
    g.lineTo(800, 1000);
    g.lineTo(0, 1000);
    g.stroke();
    g.fill();
}

function Floor2() {
    g.fillStyle = "rgba(226, 226, 226, 1)";
    g.beginPath();
    g.strokeStyle = "rgba(194, 194, 194, 1)";
    g.lineTo(0, 500);
    g.lineTo(800, 475);
    g.lineTo(800, 1000);
    g.lineTo(0, 1000);
    g.stroke();
    g.fill();
}

function Circle(centerX1, centerY2, radius3, color1, color2) {
    const centerX = centerX1;
    const centerY = centerY2;
    const radius = radius3;
    g.beginPath();
    g.arc(centerX, centerY, radius, 0.01 * Math.PI, false);
    g.fillStyle = color1;
    g.strokeStyle = color2;
    g.stroke();
    g.fill();
}

function carrot() {
    g.fillStyle = "rgba(255, 106, 0, 1)";
    g.beginPath();
    g.strokeStyle = "rgba(145, 60, 0, 1)";
    g.lineTo(400, 330);
    g.lineTo(425, 335);
    g.lineTo(400, 340);
    g.stroke();
    g.fill();
}

function snowman() {
    //base
    Circle(400, 475, 70, "rgba(236, 236, 236, 1)", "rgba(194, 194, 194, 1)");
    Circle(400, 400, 60, "rgba(236, 236, 236, 1)", "rgba(194, 194, 194, 1)");
    Circle(400, 325, 50, "rgba(236, 236, 236, 1)", "rgba(194, 194, 194, 1)");
    //rocks
    Circle(400, 400, 10, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    Circle(400, 480, 10, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    //face
    //eyes
    Circle(380, 320, 7, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    Circle(420, 320, 7, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    //mouth
    Circle(400, 350, 3, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    Circle(407.5, 349, 3, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    Circle(415, 346, 3, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    Circle(392.5, 349, 3, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    Circle(385, 346, 3, "rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)");
    //carrot
    carrot();
}

function snowflakes() {
    for (let step = 0; step < 350; step++) {
        Circle(RandomNumb(800), RandomNumb(800), 3, "rgba(236, 236, 236, 1)", "rgba(255, 255, 255, 1)");

    }
}

function tringle(center1, center2, trin1, trin2) {
        g.fillStyle = "rgba(23, 108, 0, 1)";
        g.beginPath();
        g.strokeStyle = "rgba(1, 76, 0, 1)";
        //
        g.lineTo(center1, center2);
        g.lineTo(center1 + trin2, center2);
        g.lineTo(center1, center2 - trin1);
        g.lineTo(center1 - trin2, center2);
        //
        g.stroke();
        g.fill();

    }

function tree(centerpoint1, centerpoint2) {

    

    g.fillStyle = "rgba(125, 60, 0, 1)";
    g.beginPath();
    g.strokeStyle = "rgba(76, 29, 0, 1)";
    //trunk
    g.lineTo(centerpoint1, centerpoint2);
    g.lineTo(centerpoint1+20, centerpoint2);
    g.lineTo(centerpoint1+20, centerpoint2-100);
    g.lineTo(centerpoint1-20, centerpoint2-100);
    g.lineTo(centerpoint1-20, centerpoint2);
    //leaves

    g.stroke();
    g.fill();
    tringle(centerpoint1,centerpoint2-100, 125, 125);
    tringle(centerpoint1,centerpoint2-150, 125, 115);
    tringle(centerpoint1,centerpoint2-200, 125, 105);
    tringle(centerpoint1,centerpoint2-250, 125, 95);
    tringle(centerpoint1,centerpoint2-300, 130, 85);
}

function text(){
    g.font = "bold italic 50px Arial";
    g.fillStyle = "Red";
    g.fillText("Merry Christmas", 200, 200);
}

BG();
Floor();
Floor1();
Floor2();
tree(240, 520);
tree(40, 530);
tree(570, 525);
tree(790, 530);
snowman();
snowflakes();
text();







































/*
function Ball(xPos, yPos, size, color){
    g.fillStyle = color;
    g.beginPath();
    //g.strokeStyle = color;
    g.arc(xPos, yPos, size, 0, 2 * Math.PI);
    g.closePath();
    g.fill();
    g.stroke();
}

function RandomColor(){
    let hue = Math.random() * 360;
    let saturation = 100;
    let light = 50;

    let color = `hsl(${hue}, ${saturation}%, ${light}%)`;
    return color
}



for(let i = 0; i < 500; i++){
Ball(Math.random() * (800 - 0) + 0 , Math.random() * (600 - 0) + 0, Math.random() * (25 - 10) + 10, RandomColor());
}
*/






































/*
g.fillStyle = "Blue"
g.beginPath();
g.arc(200,200,50,0,2*Math.PI);
g.closePath();
g.fill();
g.stroke();

function Ball(xPos, yPos, size, color){
    g.fillStyle = color;
    g.beginPath();
    g.arc(xPos, yPos, 100, 0, 2 * Math.PI);
    g.closePath();
    g.fill();
    g.stroke();
}

Ball(120, 240, 90, "Red");
Ball(60, 180, 30, "rgb(255, 150, 150)");
*/
/*
g.moveTo(0, 0);
g.lineTo(200, 200);
g.moveTo(300,300);
g.lineTo(500,300);
g.lineTo(500,500);
g.lineTo(300,500);
g.lineTo(300,300);
g.stroke();
*/
/*
g.beginPath();
g.strokeStyle = "green";
g.rect(300, 200, 200, 200);
g.stroke();
g.fillStyle = "red";
g.fill();
*/
/*
g.beginPath();
g.moveTo(400, 150);
g.strokeStyle = "red";
g.lineTo(200, 500);
g.lineTo(600, 500);
g.stroke();
g.fillStyle = "green";
g.fill();
*/
/*
g.beginPath();
g.moveTo(400, 500);
g.strokeStyle = "red";
g.lineTo(500, 100);
g.lineTo(200, 340);
g.lineTo(600, 340);
g.lineTo(300, 100);
g.lineTo(400, 500);
g.stroke();
*/
/*
g.beginPath();
g.moveTo(400, 100);
g.strokeStyle = "green";
g.lineTo(500, 500);
g.lineTo(200, 240);
g.lineTo(600, 240);
g.lineTo(300, 500);
g.lineTo(400, 100);
g.stroke();
*/