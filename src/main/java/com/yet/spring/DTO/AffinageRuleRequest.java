package com.yet.spring.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AffinageRuleRequest {
    private Long cheeseTypeId;
    private String actionName;
    private int repeat;
}
