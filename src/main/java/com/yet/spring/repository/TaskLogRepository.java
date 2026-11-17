package com.yet.spring.repository;

import com.yet.spring.entity.TaskLog;
import com.yet.spring.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TaskLogRepository extends JpaRepository<TaskLog, Long> {
    List<TaskLog> findByStatusAndPlannedDateLessThanEqualOrderByPlannedDateAsc(TaskStatus status, LocalDate date);
    boolean existsByCheeseBatch_Id(Long cheeseBatchId);
}