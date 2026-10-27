package com.yet.spring.DTO;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class MilkBatchesRequest {
    private Long supplierId;
    private LocalDateTime acceptanceDate;
    private BigDecimal volume;
    private BigDecimal temperature;
    private BigDecimal fatPercentage;
    private BigDecimal proteinPercentage;
    private BigDecimal acidity;
}
