package com.yet.spring.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "affinage_rules")
@Getter
@Setter
@NoArgsConstructor
public class AffinageRules {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cheese_type_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private CheeseTypes cheeseType;

    @Column(name = "action_name", nullable = false)
    private String actionName;

    @Column(name = "repeat_every_days", nullable = false)
    private int repeat;
}
