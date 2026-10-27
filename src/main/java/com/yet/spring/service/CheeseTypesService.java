package com.yet.spring.service;

import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.CheeseTypesRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CheeseTypesService {
    @Autowired
    private CheeseTypesRepository cheeseTypesRepository;

    @Transactional
    public List<CheeseTypes> getCheeseTypes() {
        return cheeseTypesRepository.findAll();
    }

    @Transactional
    public void addCheeseType(CheeseTypes cheeseTypes) {
        cheeseTypesRepository.save(cheeseTypes);
    }
}
