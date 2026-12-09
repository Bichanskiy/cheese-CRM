package com.yet.spring.service;

import com.yet.spring.DTO.MilkBatchesRequest;
import com.yet.spring.entity.MilkBatches;
import com.yet.spring.entity.Suppliers;
import com.yet.spring.repository.MilkBatchesRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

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
        if (request.getSupplierId() == null
                || request.getVolume() == null
                || request.getVolume().signum() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи поставщика и положительный объём");
        }
        Suppliers supplier = suppliersService.getSupplierById(request.getSupplierId());
        if (supplier == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Поставщик не найден");
        }
        LocalDateTime acceptanceDate = request.getAcceptanceDate();
        BigDecimal volume = request.getVolume();
        BigDecimal temperature = request.getTemperature();
        BigDecimal fatPercentage = request.getFatPercentage();
        BigDecimal proteinPercentage = request.getProteinPercentage();
        BigDecimal acidity = request.getAcidity();

        MilkBatches milkBatches = new MilkBatches(supplier, acceptanceDate, volume, temperature, fatPercentage,  proteinPercentage, acidity);
        milkBatchesRepository.save(milkBatches);
    }

    @Transactional
    public void updateMilkBatch(Long id, MilkBatchesRequest request) {
        MilkBatches batch = findMilkBatch(id);

        if (request.getSupplierId() == null
                || request.getAcceptanceDate() == null
                || request.getVolume() == null
                || request.getVolume().signum() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Укажи поставщика, дату приёмки и положительный объём");
        }

        Suppliers supplier = suppliersService.getSupplierById(request.getSupplierId());
        if (supplier == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                    "Поставщик не найден");
        }

        batch.setSupplier(supplier);
        batch.setAcceptanceDate(request.getAcceptanceDate());
        batch.setVolume(request.getVolume());
        batch.setTemperature(request.getTemperature());
        batch.setFatPercentage(request.getFatPercentage());
        batch.setProteinPercentage(request.getProteinPercentage());
        batch.setAcidity(request.getAcidity());
    }

    @Transactional
    public void deleteMilkBatch(Long id) {
        MilkBatches batch = findMilkBatch(id);

        try {
            milkBatchesRepository.delete(batch);
            milkBatchesRepository.flush();
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Нельзя удалить партию молока, из которой уже сделали сыр", e);
        }
    }

    private MilkBatches findMilkBatch(Long id) {
        return milkBatchesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Партия молока не найдена"));
    }
}
