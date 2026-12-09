package com.yet.spring.service;

import com.yet.spring.DTO.AffinageRuleRequest;
import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseTypes;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.CheeseTypesRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AffinageRulesService {
    @Autowired
    private AffinageRulesRepository affinageRulesRepository;

    @Autowired
    private CheeseTypesRepository cheeseTypesRepository;

    @Transactional
    public void addNewAffinageRule(AffinageRuleRequest request){
        if (request.getCheeseTypeId() == null
                || request.getActionName() == null
                || request.getActionName().isBlank()
                || request.getActionName().strip().length() > 255
                || request.getRepeat() < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи вид сыра, действие до 255 символов и положительный интервал");
        }
        CheeseTypes cheeseType = cheeseTypesRepository
                .findById(request.getCheeseTypeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Вид сыра не найден"));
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

    @Transactional
    public AffinageRules updateAffinageRule(Long id, AffinageRuleRequest request) {
        AffinageRules rule = findRule(id);
        String actionName = request.getActionName();

        if (actionName == null || actionName.isBlank()
                || actionName.strip().length() > 255 || request.getRepeat() < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи действие до 255 символов и положительный интервал");
        }

        if (!rule.getCheeseType().getId().equals(request.getCheeseTypeId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи текущий ID вида сыра: перенос правила пока не поддерживается");
        }

        rule.setActionName(actionName.strip());
        rule.setRepeat(request.getRepeat());
        return rule;
    }

    @Transactional
    public void deleteAffinageRule(Long id) {
        AffinageRules rule = findRule(id);
        try {
            affinageRulesRepository.delete(rule);
            affinageRulesRepository.flush();
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Правило используется в задачах и не может быть удалено", e);
        }
    }

    private AffinageRules findRule(Long id) {
        return affinageRulesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Правило аффинажа не найдено"));
    }
}
