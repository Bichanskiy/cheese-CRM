package com.yet.spring.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "milk_batches")
@Getter
@Setter
@NoArgsConstructor
public class MilkBatches {

    public MilkBatches(Suppliers supplier, LocalDateTime acceptanceDate, BigDecimal volume,
                       BigDecimal temperature, BigDecimal fatPercentage,  BigDecimal proteinPercentage, BigDecimal acidity) {
        this.acceptanceDate = acceptanceDate;
        this.volume = volume;
        this.temperature = temperature;
        this.acidity = acidity;
        this.proteinPercentage = proteinPercentage;
        this.fatPercentage = fatPercentage;
        this.supplier =  supplier;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "supplier_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Suppliers supplier;

    @Column(name = "acceptance_date", nullable = false)
    private LocalDateTime acceptanceDate;

    @Column(name = "volume", nullable = false, precision = 10, scale = 2)
    private BigDecimal volume;

    @Column(name = "temperature", precision = 4, scale = 1)
    private BigDecimal temperature;

    @Column(name = "fat_percentage", precision = 4, scale = 2)
    private BigDecimal fatPercentage;

    @Column(name = "protein_percentage", precision = 4, scale = 2)
    private BigDecimal proteinPercentage;

    @Column(name = "acidity", precision = 5, scale = 2)
    private BigDecimal acidity;

    @PrePersist
    private void setDefaults() {
        if (acceptanceDate == null) {
            acceptanceDate = LocalDateTime.now();
        }
    }
}