package com.yet.spring.repository;

import com.yet.spring.entity.TaskLog;
import com.yet.spring.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface TaskLogRepository extends JpaRepository<TaskLog, Long> {
    List<TaskLog> findByStatusAndPlannedDateLessThanEqualOrderByPlannedDateAsc(TaskStatus status, LocalDate date);
    boolean existsByCheeseBatch_Id(Long cheeseBatchId);

    @Query("""
        SELECT t FROM TaskLog t
        WHERE t.status = CAST(:status AS task_status)
          AND t.plannedDate <= :maxDate
        ORDER BY t.plannedDate ASC
        """)
    List<TaskLog> findPendingUpToDate(@Param("status") TaskStatus status,
                                      @Param("maxDate") LocalDate maxDate);
}