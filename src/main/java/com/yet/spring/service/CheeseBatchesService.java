package com.yet.spring.service;

import com.yet.spring.DTO.CheeseBatchesRequest;
import com.yet.spring.entity.CheeseBatches;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.entity.MilkBatches;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.CheeseBatchesRepository;
import com.yet.spring.repository.CheeseTypesRepository;
import com.yet.spring.repository.MilkBatchesRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
    private TaskLogService taskLogService;


    @Transactional
    public List<CheeseBatches> getCheeseBatches(){
        return cheeseBatchesRepository.findAll();
    }

    @Transactional
    public void addCheeseBatches(CheeseBatchesRequest request){
        MilkBatches milkBatch = milkBatchesRepository
                .findById(request.getMilkBatchId())
                .orElseThrow(() -> new EntityNotFoundException());
        CheeseTypes cheeseType = cheeseTypesRepository
                .findById(request.getCheeseTypeId())
                .orElseThrow(() -> new EntityNotFoundException());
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
}
