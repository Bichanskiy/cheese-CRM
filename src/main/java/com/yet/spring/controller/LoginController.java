package com.yet.spring.controller;

import com.yet.spring.DTO.UserLoginRequest;
import com.yet.spring.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/login")
public class LoginController {
    @Autowired
    UsersService usersService;

    @PostMapping()
    public String login(@RequestBody UserLoginRequest userLoginRequest) {
         return usersService.login(userLoginRequest.getLogin(), userLoginRequest.getPassword());
    }


}
