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
    const rectangleLength = textMetrics.width;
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
    const rectEndX = rectStartX + rectangleLength + rectanglePadding * 2;
    ctx.lineTo(rectEndX, textStartY);
    ctx.lineTo(rectEndX, textStartY + rectangleHeight);
    ctx.lineTo(rectStartX, textStartY + rectangleHeight);

    // Set end-point
    ctx.lineTo(rectStartX, textStartY);

    // Stroke it (do the drawing)
    ctx.stroke();

    return {
        rectStartX: rectStartX,
        rectStartY: rectStartY,
        rectEndX: rectEndX,
        rectEndY: textStartY + rectangleHeight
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

// TODO: Change variables x and y to more meaningful names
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
        rectStartY: husbandRectStartY,
        rectEndX: husbandRectEndX,
        rectEndY: husbandRectEndY
    } = drawRectangleWithText(x, y, husbandsName);

    // Draw plus sign between the rectangles
    // NOTE: 20 is padding after husband's box
    const plusSignStartX = husbandRectEndX + 20;
    const plusSignStartY = y + 40; // Middle of the rectangles
    // NOTE: +5 to roughly center vertically
    ctx.fillText("+", plusSignStartX, plusSignStartY + 5);

    const plusSignEndX = plusSignStartX + plusSignWidth;

    // Draw wife's rectangle
    const {
        rectStartX: wifeRectStartX,
        rectStartY: wifeRectStartY,
        rectEndX: wifeRectEndX,
        rectEndY: wifeRectEndY
    } = drawRectangleWithText(
        // NOTE:    There's definitely a math formula for this,
        //          but I don't know it and I can't be bothered to find out
        //          so I'm just using +40 to space it out properly
        plusSignEndX + 40,
        y,
        wifesName
    );

    const husbandRectStartPoint = {
        x: husbandRectStartX,
        y: husbandRectStartY
    };
    const husbandRectEndPoint = {
        x: husbandRectEndX,
        y: husbandRectEndY
    };
    const wifeRectStartPoint = {
        x: wifeRectStartX,
        y: wifeRectStartY
    };
    const wifeRectEndPoint = {
        x: wifeRectEndX,
        y: wifeRectEndY
    };
    return {
        husband: {
            startPoint: husbandRectStartPoint,
            endPoint: husbandRectEndPoint
        },
        wife: {
            startPoint: wifeRectStartPoint,
            endPoint: wifeRectEndPoint
        }
    };
}

// TODO: Implement this function,
// basically copy-paste from drawMarriedCouple
// and change the plus sign to a percent sign
// function drawDivorcedCouple(x, y, husbandsName, wifesName);

function drawLines(
    fathersRectStartPoint,
    mothersRectStartPoint,
    fathersRectangleLength,
    mothersRectangleLength,
    rectangleHeight = 80,
    childrenMidpoints
) {
    console.log("rectangleHeight: ", rectangleHeight)
    console.log(childrenMidpoints)
    var fathersMidPointX = fathersRectStartPoint.x + (fathersRectangleLength / 2);
    var fathersMidPointY = fathersRectStartPoint.y + rectangleHeight;
    var mothersMidPointX = mothersRectStartPoint.x + (mothersRectangleLength / 2);
    var mothersMidPointY = mothersRectStartPoint.y + rectangleHeight;
    var lineStartX = fathersMidPointX;
    var lineStartY = fathersMidPointY;
    ctx.beginPath();
    ctx.moveTo(lineStartX, lineStartY);
    ctx.lineTo(lineStartX, lineStartY + 30);
    ctx.lineTo(mothersMidPointX, lineStartY + 30);
    ctx.lineTo(mothersMidPointX, lineStartY);
    ctx.moveTo(((fathersMidPointX + mothersMidPointX) / 2), lineStartY + 30);
    ctx.lineTo(((fathersMidPointX + mothersMidPointX) / 2), lineStartY + 130);

    // Draw lines to each child
    childrenMidpoints.forEach(childMidpoint => {
        ctx.moveTo(((fathersMidPointX + mothersMidPointX) / 2), lineStartY + 130);
        ctx.lineTo(childMidpoint.x, lineStartY + 130);
        ctx.lineTo(childMidpoint.x, lineStartY + 160);
    });
    // ctx.lineTo(lineStartX, lineStartY + 130);
    // ctx.lineTo(lineStartX, lineStartY + 160);
    // ctx.moveTo(((fathersMidPointX + mothersMidPointX) / 2), lineStartY + 130);
    // ctx.lineTo(mothersMidPointX, lineStartY + 130);
    // ctx.lineTo(mothersMidPointX, lineStartY + 160);
    ctx.stroke();
}

function connectParentsToChildren(
    fathersRectStartPoint,
    fathersRectEndPoint,
    mothersRectStartPoint,
    mothersRectEndPoint,
    childrenMidpoints
) {
    console.log(childrenMidpoints)
    drawLines(
        fathersRectStartPoint = {
            x: fathersRectStartPoint.x,
            y: fathersRectStartPoint.y
        },
        mothersRectStartPoint = {
            x: mothersRectStartPoint.x,
            y: mothersRectStartPoint.y
        },
        fathersRectangleLength = fathersRectEndPoint.x - fathersRectStartPoint.x,
        mothersRectangleLength = mothersRectEndPoint.x - mothersRectStartPoint.x,
        rectangleHeight = 80,
        childrenMidpoints = childrenMidpoints
    );
}

function drawChildren(
    numOfChildren,
    fathersNameStartX,
    fathersNameStartY,
    fathersRectStartPoint,
    fathersRectEndPoint,
    mothersRectStartPoint,
    mothersRectEndPoint
) {
    // Loop to draw children rectangles
    // TODO: Need to calculate the centering offset
    // ...   based on number of children, and
    // ...   theirs and their parents' widths.
    // ...   (Probably other factors too)
    var i = 0;
    var rectangleHeight = 80; // Fixed height
    var childrenTotalWidth = numOfChildren * 100; // Rough estimate
    var childrenMidpoints = [];
    for (i = 0; i < numOfChildren; i++) {
        var {
            rectStartX: childRectStartX,
            rectStartY: childRectStartY,
            rectEndX: childRectEndX,
            rectEndY: childRectEndY
        } = drawRectangleWithText(
            fathersNameStartX + (i * 100),
            fathersNameStartY + rectangleHeight + 160,
            "Child " + (i + 1)
        );

        // Store child's midpoint for later use
        var childMidpointX = childRectStartX + ((childRectEndX - childRectStartX) / 2);
        var childMidpointY = childRectStartY;
        childrenMidpoints.push({
            x: childMidpointX,
            y: childMidpointY
        });
    }

    // TODO: Move the calculation of midpoints to either
    // ...   connectParentsToChildren or drawChildren function
    // ...   so I don't have to pass so many parameters.
    // ...   I can also pass the children's midpoints too,
    // ...   so that connectParentsToChildren fx only need
    // ...   to take in fathersMidPoint, mothersMidPoint and
    // ...   the respective children's midpoints.
    // var fathersMidPointX = fathersRectStartPoint.x + (fathersRectangleLength / 2);
    // var fathersMidPointY = fathersRectStartPoint.y + rectangleHeight;
    // var mothersMidPointX = mothersRectStartPoint.x + (mothersRectangleLength / 2);
    // var mothersMidPointY = mothersRectStartPoint.y + rectangleHeight;
    // var lineStartX = fathersMidPointX;
    // var lineStartY = fathersMidPointY;
    connectParentsToChildren(
        fathersRectStartPoint,
        fathersRectEndPoint,
        mothersRectStartPoint,
        mothersRectEndPoint,
        childrenMidpoints
    );
}

function test() {
    // Clear the canvas first
    clearCanvas();

    // Prepare data for the first married couple
    var h = "John Doe";
    var w = "Jane Doe";
    var centeringOffsetX = calculateCenteringOffsetX(h, "+");

    // Draw a married couple at the center
    const {
        husband: {
            startPoint: husbandStartPoint,
            endPoint: husbandEndPoint
        },
        wife: {
            startPoint: wifeStartPoint,
            endPoint: wifeEndPoint
        }
    } = drawMarriedCouple(
        canvas.width / 2 - centeringOffsetX,
        canvas.height / 2,
        h,
        w
    );

    // // Prepare data for the second married couple
    // h = "Michael Smith";
    // w = "Emily Smith";
    // centeringOffsetX = calculateCenteringOffsetX(h, "+");

    // // Draw another married couple below the first one
    // drawMarriedCouple(
    //     canvas.width / 2 - centeringOffsetX,
    //     canvas.height / 2 + 100,
    //     h,
    //     w
    // );

    // // Prepare data for the divorced couple
    // h = "David Johnson";
    // w = "Sarah Johnson";
    // centeringOffsetX = calculateCenteringOffsetX(h, "%");

    // // Draw a divorced couple below the second one
    // drawDivorcedCouple(
    //     canvas.width / 2 - centeringOffsetX,
    //     canvas.height / 2 + 200,
    //     h,
    //     w
    // );

    drawChildren(
        2,
        canvas.width / 2 - centeringOffsetX,
        canvas.height / 2,
        husbandStartPoint,
        husbandEndPoint,
        wifeStartPoint,
        wifeEndPoint
    );
}