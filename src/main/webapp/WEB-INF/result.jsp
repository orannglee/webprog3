<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<fmt:setLocale value="ru_RU"/>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Результат проверки</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/styles.css">
</head>
<body>
<header>
    <h1>Результат проверки</h1>
    <p>ФИО: Карцев Даниил Денисович | Группа: Р3213 | Вариант: 1005</p>
</header>

<div class="result-card">
    <table class="result-table">
        <tr>
            <th>X</th>
            <td><fmt:formatNumber value="${result.x}" minFractionDigits="1" maxFractionDigits="1"/></td>
        </tr>
        <tr>
            <th>Y</th>
            <td><fmt:formatNumber value="${result.y}" minFractionDigits="1" maxFractionDigits="1"/></td>
        </tr>
        <tr>
            <th>R</th>
            <td><fmt:formatNumber value="${result.r}" maxFractionDigits="0"/></td>
        </tr>
        <tr>
            <th>Результат</th>
            <td>
                <c:choose>
                    <c:when test="${result.hit}"><span class="hit">Попадание</span></c:when>
                    <c:otherwise><span class="miss">Промах</span></c:otherwise>
                </c:choose>
            </td>
        </tr>
        <tr>
            <th>Время проверки</th>
            <td>${result.time}</td>
        </tr>
        <tr>
            <th>Время работы</th>
            <td>${result.workTime} мс</td>
        </tr>
    </table>
    <a class="back-link" href="${pageContext.request.contextPath}/controller">← Вернуться к форме</a>
</div>
</body>
</html>
