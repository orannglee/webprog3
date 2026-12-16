package com.itmo.lab3;

import jakarta.inject.Inject;
import jakarta.servlet.DispatcherType;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@WebServlet("/areaCheck")
public class AreaCheckServlet extends HttpServlet {

    private static final List<Double> VALID_R = List.of(1.0, 2.0, 3.0, 4.0, 5.0);
    private static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm:ss");

    @Inject
    private ResultBean resultBean;

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException, ServletException {

        long start = System.nanoTime();

        if (req.getDispatcherType() != DispatcherType.FORWARD) {
            String q = req.getQueryString();
            resp.sendRedirect(req.getContextPath() + "/controller" + (q != null ? "?" + q : ""));
            return;
        }

        String xs = req.getParameter("x");
        String ys = req.getParameter("y");
        String rs = req.getParameter("r");
        if (isBlank(xs) || isBlank(ys) || isBlank(rs)) {
            resp.sendError(HttpServletResponse.SC_BAD_REQUEST, "x, y, r обязательны");
            return;
        }

        double x, y, r;
        try {
            x = Double.parseDouble(xs.replace(',', '.'));
            y = Double.parseDouble(ys.replace(',', '.'));
            r = Double.parseDouble(rs.replace(',', '.'));
        } catch (NumberFormatException e) {
            resp.sendError(HttpServletResponse.SC_BAD_REQUEST, "значения должны быть числами");
            return;
        }

        if (!isValid(x, y, r)) {
            resp.sendError(HttpServletResponse.SC_BAD_REQUEST, "значения вне диапазона");
            return;
        }

        boolean hit = checkHit(x, y, r);
        long workTime = (System.nanoTime() - start) / 1_000_000;
        String time = LocalDateTime.now().format(FMT);

        Result result = new Result(x, y, r, hit, time, workTime);
        resultBean.addResult(result);

        req.setAttribute("result", result);
        req.getRequestDispatcher("/WEB-INF/result.jsp").forward(req, resp);
    }

    private boolean isValid(double x, double y, double r) {
        return x >= -5 && x <= 3 && y >= -3 && y <= 5 && VALID_R.contains(r);
    }

    private boolean checkHit(double x, double y, double r) {
        if (x >= 0 && y >= 0) return false;
        if (x <= 0 && y >= 0) return y <= (x + r) / 2.0;
        if (x <= 0 && y <= 0) return x >= -r && y >= -r / 2.0;
        if (x >= 0 && y <= 0) return x * x + y * y <= r * r;
        return false;
    }

    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
