package com.yet.spring.repository;

import com.yet.spring.entity.AffinageRules;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AffinageRulesRepository extends JpaRepository<AffinageRules, Long> {
}
