package com.yet.spring.DTO;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class CheeseBatchesRequest {
    private Long milkBatchId;
    private Long cheeseTypeId;
    private BigDecimal weight;
    private String location;
}
