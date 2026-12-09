package com.yet.spring.controller;

import com.yet.spring.DTO.CurrentUserResponse;
import com.yet.spring.entity.Users;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @GetMapping("/me")
    public CurrentUserResponse getCurrentUser(@RequestAttribute("currentUser") Users user) {
        return new CurrentUserResponse(user.getRole(), user.getLogin(), user.getId());
    }
}
