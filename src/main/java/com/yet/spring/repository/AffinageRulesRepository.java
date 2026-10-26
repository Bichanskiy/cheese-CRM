package com.yet.spring.repository;

import com.yet.spring.entity.AffinageRules;
import com.yet.spring.entity.CheeseTypes;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AffinageRulesRepository extends JpaRepository<AffinageRules, Long> {
    List<AffinageRules> findByCheeseType(CheeseTypes cheeseType);
}
