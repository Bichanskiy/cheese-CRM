package com.yet.spring.repository;

import com.yet.spring.entity.CheeseTypes;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CheeseTypesRepository extends JpaRepository<CheeseTypes, Long> {
}
