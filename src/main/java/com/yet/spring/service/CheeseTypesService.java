package com.yet.spring.service;

import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.CheeseTypesRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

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

    @Transactional
    public CheeseTypes updateCheeseType(Long id, String name) {
        if (name == null || name.isBlank() || name.strip().length() > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Укажи название от 1 до 100 символов");
        }

        CheeseTypes cheeseType = findCheeseType(id);
        cheeseType.setName(name.strip());
        return cheeseType;
    }

    @Transactional
    public void deleteCheeseType(Long id) {
        cheeseTypesRepository.delete(findCheeseType(id));
    }

    private CheeseTypes findCheeseType(Long id) {
        return cheeseTypesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Вид сыра не найден"));
    }
}
