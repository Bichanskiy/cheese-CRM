package com.yet.spring.service;

import com.yet.spring.DTO.MilkBatchesRequest;
import com.yet.spring.entity.MilkBatches;
import com.yet.spring.entity.Suppliers;
import com.yet.spring.repository.MilkBatchesRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class MilkBatchesService {
    @Autowired
    private MilkBatchesRepository milkBatchesRepository;

    @Autowired
    private SuppliersService suppliersService;

    @Transactional
    public List<MilkBatches> getMilkBatches() {
        return milkBatchesRepository.findAll();
    }

    @Transactional
    public void addMilkBatches(MilkBatchesRequest request) {
        Suppliers supplier = suppliersService.getSupplierById(request.getSupplierId());
        LocalDateTime acceptanceDate = request.getAcceptanceDate();
        BigDecimal volume = request.getVolume();
        BigDecimal temperature = request.getTemperature();
        BigDecimal fatPercentage = request.getFatPercentage();
        BigDecimal proteinPercentage = request.getProteinPercentage();
        BigDecimal acidity = request.getAcidity();

        MilkBatches milkBatches = new MilkBatches(supplier, acceptanceDate, volume, temperature, fatPercentage,  proteinPercentage, acidity);
        milkBatchesRepository.save(milkBatches);
    }
}
