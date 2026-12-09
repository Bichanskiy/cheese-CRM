package com.yet.spring.repository;

import com.yet.spring.entity.TaskLog;
import com.yet.spring.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface TaskLogRepository extends JpaRepository<TaskLog, Long> {
    boolean existsByCheeseBatch_Id(Long cheeseBatchId);

    @Query(value = """
        SELECT * FROM task_log
        WHERE status = CAST(:status AS task_status)
          AND planned_date <= :maxDate
        ORDER BY planned_date ASC
        """, nativeQuery = true)
    List<TaskLog> findPendingUpToDate(@Param("status") String status,
                                      @Param("maxDate") LocalDate maxDate);
}