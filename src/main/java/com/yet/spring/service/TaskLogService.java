package com.yet.spring.service;

import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseBatches;
import com.yet.spring.entity.TaskLog;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.TaskLogRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskLogService {
    @Autowired
    private TaskLogRepository taskLogRepository;

    @Autowired
    private AffinageRulesRepository affinageRulesRepository;

    @Transactional
    public void addTaskAfterCheeseCreating(CheeseBatches cheeseBatch){
        List<AffinageRules> affinageRules = affinageRulesRepository
                .findByCheeseType(cheeseBatch.getCheeseType());
        for (AffinageRules affinageRule : affinageRules) {
            TaskLog taskLog = new TaskLog();
            taskLog.setCheeseBatch(cheeseBatch);
            taskLog.setAffinageRule(affinageRule);
            taskLog.setPlannedDate(cheeseBatch.getProductionDate()
                    .plusDays(affinageRule.getRepeat()));
            taskLogRepository.save(taskLog);
        }

    }

}
