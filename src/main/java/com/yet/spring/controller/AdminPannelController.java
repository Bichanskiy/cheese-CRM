package com.yet.spring.controller;

import com.yet.spring.AccessCheck;
import com.yet.spring.DTO.UserLoginRequest;
import com.yet.spring.entity.Users;
import com.yet.spring.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin-panel")
public class AdminPannelController {

    @Autowired
    private UsersService usersService;

    @Autowired
    private AccessCheck accessCheck;

    @GetMapping("/users")
    public List<Users> getUsers(@RequestAttribute("currentUser") Users currentUser) {
        accessCheck.check(currentUser, "admin");
        return usersService.getAllUsers();
    }

    @PostMapping("/users")
    public void addUser(@RequestAttribute("currentUser") Users currentUser,
                         @RequestBody UserLoginRequest user) {
        accessCheck.check(currentUser, "admin");
        usersService.addUser(user.getLogin(), user.getPassword(), user.getRole());
    }
}
