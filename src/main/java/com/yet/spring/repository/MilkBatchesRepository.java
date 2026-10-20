package com.yet.spring.repository;

import com.yet.spring.entity.MilkBatches;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MilkBatchesRepository
        extends JpaRepository<MilkBatches, Long> {
}