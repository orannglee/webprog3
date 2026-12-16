<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Лабораторная работа number three</title>
    <link rel="stylesheet" href="styles.css">
    <script type="module" src="script.js"></script>
</head>
<body>
<header>
    <h1>Лабораторная работа 3</h1>
    <p>ФИО: Карцев Даниил Денисович</p>
    <p>Группа: Р3213</p>
    <p>Вариант: 1005</p>
</header>

<div class="main">
    <div class="left-section">
        <form class="input-block" action="controller" method="get">

            
            <div>
                <span>Координата X:</span><br>
                <label><input type="radio" name="x" value="-5"> -5</label>
                <label><input type="radio" name="x" value="-4"> -4</label>
                <label><input type="radio" name="x" value="-3"> -3</label>
                <label><input type="radio" name="x" value="-2"> -2</label>
                <label><input type="radio" name="x" value="-1"> -1</label>
                <label><input type="radio" name="x" value="0"> 0</label>
                <label><input type="radio" name="x" value="1"> 1</label>
                <label><input type="radio" name="x" value="2"> 2</label>
                <label><input type="radio" name="x" value="3"> 3</label>
            </div>

            
            <div>
                <label for="y-text">Координата Y:</label>
                <input type="text" id="y-text" name="y" placeholder="Y ∈ [-3, 5]" required>
            </div>

        
            <div>
                <label for="r-select">Радиус R:</label>
                <select id="r-select" name="r" required>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3" selected>3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
            </div>

            <button type="submit">Проверить</button>
            <div id="error" class="error"></div>
        </form>

        <canvas id="canvas" width="460" height="460"></canvas>
    </div>

    <div class="table-right">
        <table>
            <caption>История проверок</caption>
            <thead>
                <tr>
                    <th>X</th><th>Y</th><th>R</th>
                    <th>Результат</th><th>Время</th><th>Время работы</th>
                </tr>
            </thead>
            <tbody>
                <c:forEach var="res" items="${resultBean.results}">
                    <tr data-x="${res.x}" data-y="${res.y}"
                        data-r="${res.r}" data-hit="${res.hit}">
                        <td>${res.x}</td>
                        <td>${res.y}</td>
                        <td>${res.r}</td>
                        <td class="${res.hit ? 'hit' : 'miss'}">
                            ${res.hit ? 'Попадание' : 'Промах'}
                        </td>
                        <td>${res.time}</td>
                        <td>${res.workTime} мс</td>
                    </tr>
                </c:forEach>
            </tbody>
        </table>
        <a class="back-link" href="controller?clear=true">Очистить таблицу</a>
    </div>
</div>
</body>
</html>