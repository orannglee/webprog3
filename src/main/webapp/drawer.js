const FILL = "rgba(126, 126, 222, 0.4)";
const STROKE = "#243bbf";
const AXIS = "#2d3748";

export function drawPicture(width, height, centerX, centerY, ctx, r, points) {
    ctx.clearRect(0, 0, width, height);
    drawFigures(ctx, centerX, centerY, r);
    drawAxes(ctx, width, height, centerX, centerY);
    drawLabels(ctx, centerX, centerY, r, width);
    drawDots(ctx, centerX, centerY, r, points);
}

function drawFigures(ctx, centerX, centerY, r) {
    ctx.fillStyle = FILL;
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 1.5;

    // 2-й квадрант: треугольник (0,0)-(-R,0)-(0,R/2)
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX - r, centerY);
    ctx.lineTo(centerX, centerY - r / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3-й квадрант: прямоугольник [-R,0]x[-R/2,0]
    ctx.beginPath();
    ctx.rect(centerX - r, centerY, r, r / 2);
    ctx.fill();
    ctx.stroke();

    // 4-й квадрант: четверть круга радиуса R
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, r, 0, Math.PI / 2, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

function drawAxes(ctx, width, height, centerX, centerY) {
    ctx.strokeStyle = AXIS;
    ctx.fillStyle = AXIS;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width, centerY);
    ctx.lineTo(width - 10, centerY - 5);
    ctx.lineTo(width - 10, centerY + 5);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(centerX, height);
    ctx.lineTo(centerX, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX - 5, 10);
    ctx.lineTo(centerX + 5, 10);
    ctx.closePath();
    ctx.fill();
}

function drawLabels(ctx, centerX, centerY, r, width) {
    ctx.fillStyle = AXIS;
    ctx.font = "12px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    ctx.fillText("x", width - 14, centerY + 8);
    ctx.fillText("y", centerX + 12, 4);

    ctx.fillText("-R",   centerX - r,     centerY + 8);
    ctx.fillText("-R/2", centerX - r / 2, centerY + 8);
    ctx.fillText("R/2",  centerX + r / 2, centerY + 8);
    ctx.fillText("R",    centerX + r,     centerY + 8);

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("R",    centerX + 8, centerY - r);
    ctx.fillText("R/2",  centerX + 8, centerY - r / 2);
    ctx.fillText("-R/2", centerX + 8, centerY + r / 2);
    ctx.fillText("-R",   centerX + 8, centerY + r);
}

function drawDots(ctx, centerX, centerY, r, points) {
    points.forEach(pt => {
        // Пересчитываем пиксели из координат и текущего R
        const px = centerX + (pt.x / pt.r) * r;
        const py = centerY - (pt.y / pt.r) * r;

        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = pt.hit ? "#2f855a" : "#e53e3e";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.stroke();
    });
}
