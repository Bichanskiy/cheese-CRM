package com.yet.spring.controller;

import com.yet.spring.entity.Suppliers;
import com.yet.spring.repository.SuppliersRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SuppliersController {
    @Autowired
    private SuppliersRepository suppliersRepository;

    @GetMapping
    public List<Suppliers> getAllSuppliers(){
        return suppliersRepository.findAll();
    }

    @PostMapping
    public Suppliers saveSuppliers(@RequestBody Suppliers suppliers){
        return suppliersRepository.save(suppliers);
    }

    @DeleteMapping("/{id}")
    public void deleteSuppliers(@PathVariable Long id){
        suppliersRepository.deleteById(id);
    }


}
