package com.bookstore.onlinebookstore.dto;

import java.math.BigDecimal;

public class SalesChartDTO {
    private String label;
    private BigDecimal value;

    public SalesChartDTO(String label, BigDecimal value) {
        this.label = label;
        this.value = value;
    }

    public String getLabel() { return label; }
    public BigDecimal getValue() { return value; }
}
