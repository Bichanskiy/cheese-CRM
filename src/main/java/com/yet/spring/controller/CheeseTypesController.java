package com.yet.spring.controller;

import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.CheeseTypesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cheese_types")
public class CheeseTypesController {
    @Autowired
    private CheeseTypesRepository cheeseTypesRepository;

    @GetMapping
    public List<CheeseTypes> getAllCheeseTypes() {
        return cheeseTypesRepository.findAll();
    }

    @PostMapping
    public CheeseTypes addCheeseType(@RequestBody CheeseTypes cheeseTypes) {
        return cheeseTypesRepository.save(cheeseTypes);
    }
}
