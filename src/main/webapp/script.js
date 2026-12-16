import { drawPicture } from "./drawer.js";

window.onload = () => {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const form = document.querySelector('.input-block');
    const yText = document.getElementById('y-text');
    const rSelect = document.getElementById('r-select');
    const error = document.getElementById('error');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Собираем точки из таблицы
    function getPoints() {
        const rows = document.querySelectorAll('tbody tr');
        const points = [];
        rows.forEach(row => {
            points.push({
                x: parseFloat(row.dataset.x),
                y: parseFloat(row.dataset.y),
                r: parseFloat(row.dataset.r),
                hit: row.dataset.hit === 'true'
            });
        });
        return points;
    }

    function redraw() {
        const r = rSelect.value ? parseFloat(rSelect.value) : 3;
        const points = getPoints();
        drawPicture(canvas.width, canvas.height, centerX, centerY, ctx, r * 40, points);
    }

    redraw();
    rSelect.addEventListener('change', redraw);

    // Валидация формы
    form.addEventListener('submit', (e) => {
        const yRaw = yText.value.trim().replace(',', '.');
        const y = parseFloat(yRaw);
        let msg = '';

        const xChecked = document.querySelector('input[name="x"]:checked');
        if (!xChecked) msg = 'Выберите X';
        else if (!/^-?\d+(\.\d{1,2})?$/.test(yRaw)) msg = 'Y должен быть числом';
        else if (y < -3 || y > 5) msg = 'Y должен быть в [-3, 5]';
        else if (!rSelect.value) msg = 'Выберите R';

        if (msg) {
            e.preventDefault();
            error.textContent = msg;
        } else {
            yText.value = yRaw;
            error.textContent = '';
        }
    });

    // Клик по canvas
    canvas.addEventListener('click', (e) => {
        if (!rSelect.value) {
            error.textContent = 'Сначала выберите радиус R';
            return;
        }

        const rect = canvas.getBoundingClientRect();
        const px = (e.clientX - rect.left) * (canvas.width / rect.width);
        const py = (e.clientY - rect.top) * (canvas.height / rect.height);
        const r = parseFloat(rSelect.value);
        const scale = 40;

        const x = ((px - centerX) / scale).toFixed(2);
        const y = ((centerY - py) / scale).toFixed(2);

        if (x < -5 || x > 3 || y < -3 || y > 5) {
            error.textContent = 'Точка вне допустимых диапазонов';
            return;
        }

        const params = new URLSearchParams({ x, y, r: rSelect.value });
        window.location.href = 'controller?' + params;
    });
};
