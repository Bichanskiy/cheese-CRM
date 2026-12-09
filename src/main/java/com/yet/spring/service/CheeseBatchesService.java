package com.yet.spring.service;

import com.yet.spring.DTO.CheeseBatchesRequest;
import com.yet.spring.entity.CheeseBatches;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.entity.MilkBatches;
import com.yet.spring.repository.*;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CheeseBatchesService {
    @Autowired
    private CheeseBatchesRepository cheeseBatchesRepository;

    @Autowired
    private MilkBatchesRepository milkBatchesRepository;

    @Autowired
    private CheeseTypesRepository cheeseTypesRepository;

    @Autowired
    private TaskLogRepository taskLogRepository;

    @Autowired
    private TaskLogService taskLogService;


    @Transactional
    public List<CheeseBatches> getCheeseBatches(){
        return cheeseBatchesRepository.findAll();
    }

    @Transactional
    public void addCheeseBatches(CheeseBatchesRequest request){
        if (request.getMilkBatchId() == null
                || request.getCheeseTypeId() == null
                || request.getWeight() == null
                || request.getWeight().signum() <= 0
                || request.getLocation() == null
                || request.getLocation().isBlank()
                || request.getLocation().strip().length() > 255) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи партию молока, вид сыра, положительный вес и место хранения до 255 символов");
        }
        MilkBatches milkBatch = milkBatchesRepository
                .findById(request.getMilkBatchId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Партия молока не найдена"));
        CheeseTypes cheeseType = cheeseTypesRepository
                .findById(request.getCheeseTypeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Вид сыра не найден"));
        BigDecimal weight = request.getWeight();
        String location = request.getLocation();

        CheeseBatches cheese = new CheeseBatches();
        cheese.setMilkBatch(milkBatch);
        cheese.setCheeseType(cheeseType);
        cheese.setWeight(weight);
        cheese.setLocation(location);

        CheeseBatches savedCheese = cheeseBatchesRepository.save(cheese);
        taskLogService.addTaskAfterCheeseCreating(savedCheese);
    }

    @Transactional
    public void updateCheeseBatch(Long id, BigDecimal weight, String location) {

        CheeseBatches batch = findCheeseBatch(id);

        if (weight == null || weight.signum() <= 0
                || location == null || location.isBlank()
                || location.strip().length() > 255) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи положительный вес и место хранения до 255 символов");
        }

        batch.setWeight(weight);
        batch.setLocation(location.strip());
    }

    @Transactional
    public void deleteCheeseBatch(Long id) {
        CheeseBatches batch = findCheeseBatch(id);

        if (taskLogRepository.existsByCheeseBatch_Id(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "У партии есть задачи аффинажа. Удаление недоступно");
        }

        cheeseBatchesRepository.delete(batch);
    }

    private CheeseBatches findCheeseBatch(Long id) {
        return cheeseBatchesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Партия сыра не найдена"));
    }
}
