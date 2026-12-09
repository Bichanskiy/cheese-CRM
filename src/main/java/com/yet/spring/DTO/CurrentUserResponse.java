package com.yet.spring.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CurrentUserResponse {
    private String role;

    public CurrentUserResponse(String role) {
        this.role = role;
    }
}
