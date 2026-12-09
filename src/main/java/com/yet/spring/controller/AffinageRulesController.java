package com.yet.spring.controller;

import com.yet.spring.AccessCheck;
import com.yet.spring.DTO.AffinageRuleRequest;
import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.Users;
import com.yet.spring.service.AffinageRulesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/affinage")
public class AffinageRulesController {
    @Autowired
    private AffinageRulesService affinageRulesService;

    @Autowired
    private AccessCheck accessCheck;

    @PostMapping
    public void addNewAffinageRules(@RequestBody AffinageRuleRequest request,
                                    @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        affinageRulesService.addNewAffinageRule(request);
    }

    @GetMapping
    public List<AffinageRules> getAllAffinageRules(@RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        return affinageRulesService.getRules();
    }

    @PutMapping("/{id}")
    public AffinageRules updateAffinageRule(@PathVariable Long id,
                                            @RequestBody AffinageRuleRequest request,
                                            @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        return affinageRulesService.updateAffinageRule(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAffinageRule(@PathVariable Long id,
                                   @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        affinageRulesService.deleteAffinageRule(id);
    }
}
