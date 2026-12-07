package com.yet.spring.controller;

import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.CheeseTypesRepository;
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

    @GetMapping
    public List<CheeseTypes> getAllCheeseTypes() {
        return cheeseTypesService.getCheeseTypes();
    }

    @PostMapping
    public void addCheeseType(@RequestBody CheeseTypes cheeseTypes) {
        cheeseTypesService.addCheeseType(cheeseTypes);
    }

    @PutMapping("/{id}")
    public CheeseTypes updateCheeseType(@PathVariable Long id,
                                        @RequestBody CheeseTypes request) {
        return cheeseTypesService.updateCheeseType(id, request.getName());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCheeseType(@PathVariable Long id) {
        cheeseTypesService.deleteCheeseType(id);
    }
}
