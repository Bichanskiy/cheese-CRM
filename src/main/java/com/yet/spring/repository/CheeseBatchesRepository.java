package com.yet.spring.repository;

import com.yet.spring.entity.CheeseBatches;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CheeseBatchesRepository
        extends JpaRepository<CheeseBatches, Long> {
}