package com.yet.spring.controller;

import com.yet.spring.entity.Suppliers;
import com.yet.spring.repository.SuppliersRepository;
import com.yet.spring.service.SuppliersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SuppliersController {
    @Autowired
    private SuppliersService suppliersService;

    @GetMapping
    public List<Suppliers> getAllSuppliers(){
        return suppliersService.getAllSuppliers();
    }

    @PostMapping
    public void saveSuppliers(@RequestBody Suppliers supplier){
        suppliersService.addSupplier(supplier);
    }

    @DeleteMapping("/{id}")
    public void deleteSuppliers(@PathVariable Long id){
        suppliersService.deleteSuppliersById(id);
    }

    @PutMapping("/{id}")
    public Suppliers updateSupplier(@PathVariable Long id, @RequestBody Suppliers request) {
        return suppliersService.updateSupplier(id, request.getName());
    }
}
