// Draw a simple family tree shape on a canvas
// Author: Irfan Zainudin
// Date: 18-01-2026
// Assisted by autocomplete in VSCode

// Setup canvas
const canvas = document.getElementById("myCanvas");
canvas.width = document.body.clientWidth;
canvas.height = document.body.clientHeight;
const ctx = canvas.getContext("2d");

function drawRectangleWithText(
    textStartX,
    textStartY,
    fillText = "Family Tree",
    rectanglePadding = 20
) {
    // Set font size and type
    ctx.font = "16px Arial";
    
    // Set rectangle dimensions based on text size
    const textMetrics = ctx.measureText(fillText);
    const rectangleWidth = textMetrics.width;
    const rectangleHeight = 80; // Fixed height
    
    // Put text
    const fontX = textStartX + textStartY;
    const fontY = textStartY + rectangleHeight / 2 + 5; // NOTE: +5 to roughly center vertically
    ctx.fillText(fillText, textStartX, fontY);
    
    ctx.beginPath();

    // Set start-point
    const rectStartX = textStartX - rectanglePadding;
    const rectStartY = textStartY;
    ctx.moveTo(rectStartX, rectStartY);

    // Set sub-points
    const rectEndX = rectStartX + rectangleWidth + rectanglePadding * 2;
    ctx.lineTo(rectEndX, textStartY);
    ctx.lineTo(rectEndX, textStartY + rectangleHeight);
    ctx.lineTo(rectStartX, textStartY + rectangleHeight);

    // Set end-point
    ctx.lineTo(rectStartX, textStartY);

    // Stroke it (do the drawing)
    ctx.stroke();
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Clear the canvas first
clearCanvas();

// Draw the rectangle with text in the center of the canvas
// NOTE: I don't center it perfectly, just roughly
// NOTE: I don't know why 40 is needed, but it works
drawRectangleWithText(canvas.width / 2 - 40, canvas.height / 2 - 40);