package com.yet.spring.service;

import com.yet.spring.entity.Suppliers;
import com.yet.spring.repository.SuppliersRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
        suppliersRepository.deleteById(id);
    }

    @Transactional
    public Suppliers getSupplierById(Long id) {
        return suppliersRepository.getSupplierById(id);
    }
}
