package com.yet.spring.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CurrentUserResponse {
    private Long id;
    private String login;
    private String role;

    public CurrentUserResponse(String role,  String login, Long id) {
        this.role = role;
        this.login = login;
        this.id = id;
    }
}
