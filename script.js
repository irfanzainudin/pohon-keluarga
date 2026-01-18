// Draw a simple family tree shape on a canvas
// Author: Irfan Zainudin
// Date: 18-01-2026
// Assisted by autocomplete in VSCode

// Setup canvas
const canvas = document.getElementById("myCanvas");
canvas.width = document.body.clientWidth;
// TODO: Make canvas height dynamic based on content
canvas.height = document.body.clientHeight + 500; // Extra space for scrolling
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

    return {
        rectStartX: rectStartX,
        rectEndX: rectEndX,
    };
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function calculateCenteringOffsetX(
    husbandsName,
    relationshipSign,
    defaultRectanglePadding = 20,
    defaultRelationshipSignPadding = 20,
) {
    const husbandTextWidth = ctx.measureText(husbandsName).width;
    const relationshipSignWidth = ctx.measureText(relationshipSign).width;
    
    const totalWidth = (
        husbandTextWidth
        + (defaultRectanglePadding * 2)
        + defaultRelationshipSignPadding
        + (relationshipSignWidth / 2)
    );

    return totalWidth / 2 + 50; // Rough centering offset
}

function drawMarriedCouple(
    x,
    y,
    husbandsName = "Husband",
    wifesName = "Wife"
) {
    // Set font size and type
    ctx.font = "16px Arial";

    // Set spacing for the plus sign
    const fillText = "+";
    const textMetrics = ctx.measureText(fillText);
    const plusSignWidth = textMetrics.width;

    // Draw two rectangles side by side, with plus sign in between,
    // to represent married couple
    const {
        rectStartX: husbandRectStartX,
        rectEndX: husbandRectEndX
    } = drawRectangleWithText(x, y, husbandsName);

    // Draw plus sign between the rectangles
    // NOTE: 20 is padding after husband's box
    const plusSignStartX = husbandRectEndX + 20;
    const plusSignStartY = y + 40; // Middle of the rectangles
    // NOTE: +5 to roughly center vertically
    ctx.fillText("+", plusSignStartX, plusSignStartY + 5);

    const plusSignEndX = plusSignStartX + plusSignWidth;

    // Draw wife's rectangle
    const _ = drawRectangleWithText(
        // NOTE:    There's definitely a math formula for this,
        //          but I don't know it and I can't be bothered to find out
        //          so I'm just using +40 to space it out properly
        plusSignEndX + 40,
        y,
        wifesName
    );
}

function drawDivorcedCouple(
    x,
    y,
    husbandsName = "Husband",
    wifesName = "Wife"
) {
    // Set font size and type
    ctx.font = "16px Arial";

    // Set spacing for the plus sign
    const fillText = "%";
    const textMetrics = ctx.measureText(fillText);
    const plusSignWidth = textMetrics.width;

    // Draw two rectangles side by side, with plus sign in between,
    // to represent married couple
    const {
        rectStartX: husbandRectStartX,
        rectEndX: husbandRectEndX
    } = drawRectangleWithText(x, y, husbandsName);

    // Draw plus sign between the rectangles
    // NOTE: 20 is padding after husband's box
    const plusSignStartX = husbandRectEndX + 20;
    const plusSignStartY = y + 40; // Middle of the rectangles
    // NOTE: +5 to roughly center vertically
    ctx.fillText("%", plusSignStartX, plusSignStartY + 5);

    const plusSignEndX = plusSignStartX + plusSignWidth;

    // Draw wife's rectangle
    const _ = drawRectangleWithText(
        // NOTE / TODO: There's definitely a math formula for this,
        //              but I don't know it and I can't be bothered to find out
        //              so I'm just using +40 to space it out properly
        plusSignEndX + 40,
        y,
        wifesName
    );
}

// Clear the canvas first
clearCanvas();

// Prepare data for the first married couple
var h = "John Doe";
var w = "Jane Doe";
var centeringOffsetX = calculateCenteringOffsetX(h, "+");

// Draw a married couple at the center
drawMarriedCouple(
    canvas.width / 2 - centeringOffsetX,
    canvas.height / 2,
    h,
    w
);

// Prepare data for the second married couple
h = "Michael Smith";
w = "Emily Smith";
centeringOffsetX = calculateCenteringOffsetX(h, "+");

// Draw another married couple below the first one
drawMarriedCouple(
    canvas.width / 2 - centeringOffsetX,
    canvas.height / 2 + 100,
    h,
    w
);

// Prepare data for the divorced couple
h = "David Johnson";
w = "Sarah Johnson";
centeringOffsetX = calculateCenteringOffsetX(h, "%");

// Draw a divorced couple below the second one
drawDivorcedCouple(
    canvas.width / 2 - centeringOffsetX,
    canvas.height / 2 + 200,
    h,
    w
);