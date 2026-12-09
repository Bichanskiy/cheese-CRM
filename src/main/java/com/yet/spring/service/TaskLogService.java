package com.yet.spring.service;

import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseBatches;
import com.yet.spring.entity.TaskLog;
import com.yet.spring.enums.TaskStatus;
import com.yet.spring.repository.AffinageRulesRepository;
import com.yet.spring.repository.TaskLogRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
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
            taskLog.setStatus(TaskStatus.PENDING);
            taskLogRepository.save(taskLog);
        }
    }

    @Transactional
    public List<TaskLog> getTasks(){
        return taskLogRepository.findAll();
    }

    @Transactional
    public void completeAndAddNewTask(Long id) {
        TaskLog task = taskLogRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Задача не найдена"));

        if (task.getStatus() == TaskStatus.PENDING) {
            task.setStatus(TaskStatus.COMPLETED);
            task.setExecutionTime(LocalDateTime.now());
        }
        else{
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Завершить можно только задачу в статусе ожидания");
        }

        TaskLog newTaskLog = new TaskLog();
        newTaskLog.setCheeseBatch(task.getCheeseBatch());
        newTaskLog.setAffinageRule(task.getAffinageRule());
        newTaskLog.setPlannedDate(LocalDate.now().plusDays(task.getAffinageRule().getRepeat()));

        taskLogRepository.save(newTaskLog);
    }

    @Transactional
    public List<TaskLog> getTodayTasks() {
        return taskLogRepository
                .findByStatusAndPlannedDateLessThanEqualOrderByPlannedDateAsc(
                        TaskStatus.PENDING, LocalDate.now());
    }
}
