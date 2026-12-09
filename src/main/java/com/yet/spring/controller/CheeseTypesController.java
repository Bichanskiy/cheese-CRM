package com.yet.spring.controller;

import com.yet.spring.AccessCheck;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.entity.Users;
import com.yet.spring.service.CheeseTypesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cheese_types")
public class CheeseTypesController {
    @Autowired
    private CheeseTypesService cheeseTypesService;

    @Autowired
    private AccessCheck accessCheck;

    @GetMapping
    public List<CheeseTypes> getAllCheeseTypes(@RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        return cheeseTypesService.getCheeseTypes();
    }

    @PostMapping
    public void addCheeseType(@RequestBody CheeseTypes cheeseTypes,
                              @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        cheeseTypesService.addCheeseType(cheeseTypes);
    }

    @PutMapping("/{id}")
    public CheeseTypes updateCheeseType(@PathVariable Long id,
                                        @RequestBody CheeseTypes request,
                                        @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        return cheeseTypesService.updateCheeseType(id, request.getName());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCheeseType(@PathVariable Long id,
                                 @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        cheeseTypesService.deleteCheeseType(id);
    }
}
