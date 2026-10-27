package com.yet.spring.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.yet.spring.enums.TaskStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnTransformer;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "task_log")
@Getter
@Setter
@NoArgsConstructor
public class TaskLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cheese_batch_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private CheeseBatches cheeseBatch;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "affinage_rule_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private AffinageRules affinageRule;

    @Column(name = "planned_date", nullable = false)
    private LocalDate plannedDate;

    @Convert(converter = TaskStatus.DatabaseConverter.class)
    @ColumnTransformer(write = "CAST(? AS task_status)")
    @Column(name = "status", nullable = false, columnDefinition = "task_status")
    private TaskStatus status = TaskStatus.PENDING;

    @Column(name = "execution_time")
    private LocalDateTime executionTime;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "executed_by")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Users executedBy;

    @PrePersist
    private void setDefaults() {
        if (status == null) {
            status = TaskStatus.PENDING;
        }
    }
}