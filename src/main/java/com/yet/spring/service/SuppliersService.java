package com.yet.spring.service;

import com.yet.spring.entity.Suppliers;
import com.yet.spring.repository.SuppliersRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SuppliersService {
    @Autowired
    private SuppliersRepository suppliersRepository;

    @Transactional
    public List<Suppliers> getAllSuppliers() {
        return suppliersRepository.findAll();
    }

    @Transactional
    public void addSupplier(Suppliers suppliers) {
        suppliersRepository.save(suppliers);
    }

    @Transactional
    public void deleteSuppliersById(Long id) {
        Suppliers supplier = suppliersRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Поставщик не найден"));
        try {
            suppliersRepository.delete(supplier);
            suppliersRepository.flush();
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Нельзя удалить поставщика, к которому привязаны партии молока", e);
        }
    }

    @Transactional
    public Suppliers getSupplierById(Long id) {
        return suppliersRepository.getSupplierById(id);
    }

    @Transactional
    public Suppliers updateSupplier(Long id, String name) {
        if (name == null || name.isBlank() || name.strip().length() > 255) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Укажи название от 1 до 255 символов");
        }

        Suppliers supplier = suppliersRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Поставщик не найден"));

        supplier.setName(name.strip());
        return supplier;
    }
}
