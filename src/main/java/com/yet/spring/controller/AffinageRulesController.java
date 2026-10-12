package com.yet.spring.controller;

import com.yet.spring.DTO.AffinageRuleRequest;
import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.CheeseTypesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/affinage")
public class AffinageRulesController {
    @Autowired
    private AffinageRulesRepository affinageRulesRepository;
    @Autowired
    private CheeseTypesRepository cheeseTypesRepository;

    @PostMapping
    public AffinageRules newAffinageRules(@RequestBody AffinageRuleRequest request) {
        CheeseTypes cheeseType = cheeseTypesRepository.findById(request.getCheeseTypeId())
                .orElseThrow(() -> new RuntimeException("Сыр не найден"));

        AffinageRules rule = new AffinageRules();
        rule.setCheeseType(cheeseType);
        rule.setActionName(request.getActionName());
        rule.setRepeat(request.getRepeat());
        return affinageRulesRepository.save(rule);
    }

    @GetMapping
    public List<AffinageRules> getAllAffinageRules() {
        return affinageRulesRepository.findAll();
    }
}
