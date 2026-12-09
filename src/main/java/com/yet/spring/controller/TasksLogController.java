package com.yet.spring.controller;

import com.yet.spring.entity.TaskLog;
import com.yet.spring.service.TaskLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TasksLogController {
    @Autowired
    private TaskLogService taskLogService;

    @GetMapping
    public List<TaskLog> getTasks(){
        return taskLogService.getTasks();
    }

    @PostMapping("/{id}/complete")
    public void completeTask(@PathVariable Long id){
        taskLogService.completeAndAddNewTask(id);
    }

    @GetMapping("/today")
    public List<TaskLog> getTodayTasks() {
        return taskLogService.getTodayTasks();
    }
}
