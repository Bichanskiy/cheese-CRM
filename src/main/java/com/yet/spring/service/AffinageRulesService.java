package com.yet.spring.service;

import com.yet.spring.DTO.AffinageRuleRequest;
import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.CheeseTypesRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AffinageRulesService {
    @Autowired
    private AffinageRulesRepository affinageRulesRepository;

    @Autowired
    private CheeseTypesRepository cheeseTypesRepository;

    @Transactional
    public void addNewAffinageRule(AffinageRuleRequest request){
        CheeseTypes cheeseType = cheeseTypesRepository
                .findById(request.getCheeseTypeId())
                .orElseThrow(() -> new EntityNotFoundException("CheeseType not found"));
        AffinageRules affinageRule = new AffinageRules();
        affinageRule.setCheeseType(cheeseType);
        affinageRule.setActionName(request.getActionName());
        affinageRule.setRepeat(request.getRepeat());
        affinageRulesRepository.save(affinageRule);
    }

    @Transactional
    public List<AffinageRules> getRules(){
        return affinageRulesRepository.findAll();
    }
}
