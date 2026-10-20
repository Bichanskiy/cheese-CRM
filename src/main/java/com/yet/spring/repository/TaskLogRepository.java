package com.yet.spring.repository;

import com.yet.spring.entity.TaskLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskLogRepository
        extends JpaRepository<TaskLog, Long> {
}