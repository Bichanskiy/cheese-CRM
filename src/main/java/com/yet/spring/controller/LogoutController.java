package com.yet.spring.controller;

import com.yet.spring.entity.Users;
import com.yet.spring.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/logout")
public class LogoutController {
    @Autowired
    private UsersService usersService;

    @PostMapping
    public void logout(@RequestAttribute("currentUser") Users currentUser) {
        usersService.logout(currentUser.getSessionToken());
    }

}
