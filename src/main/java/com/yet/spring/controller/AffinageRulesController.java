package com.yet.spring.controller;

import com.yet.spring.DTO.AffinageRuleRequest;
import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.CheeseTypesRepository;
import com.yet.spring.service.AffinageRulesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/affinage")
public class AffinageRulesController {
    @Autowired
    private AffinageRulesService affinageRulesService;

    @PostMapping
    public void addNewAffinageRules(@RequestBody AffinageRuleRequest request) {
        affinageRulesService.addNewAffinageRule(request);
    }

    @GetMapping
    public List<AffinageRules> getAllAffinageRules() {
        return affinageRulesService.getRules();
    }
}
