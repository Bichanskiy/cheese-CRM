package com.yet.spring.controller;

import com.yet.spring.AccessCheck;
import com.yet.spring.entity.Suppliers;
import com.yet.spring.entity.Users;
import com.yet.spring.service.SuppliersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SuppliersController {
    @Autowired
    private SuppliersService suppliersService;

    @Autowired
    private AccessCheck accessCheck;

    @GetMapping
    public List<Suppliers> getAllSuppliers(@RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");

        return suppliersService.getAllSuppliers();
    }

    @PostMapping
    public void saveSuppliers(@RequestBody Suppliers supplier,
                              @RequestAttribute("currentUser") Users user){
        accessCheck.check(user, "admin");
        suppliersService.addSupplier(supplier);
    }

    @DeleteMapping("/{id}")
    public void deleteSuppliers(@PathVariable Long id,
                                @RequestAttribute("currentUser") Users user){
        accessCheck.check(user, "admin");

        suppliersService.deleteSuppliersById(id);
    }

    @PutMapping("/{id}")
    public Suppliers updateSupplier(@PathVariable Long id, @RequestBody Suppliers request,
                                    @RequestAttribute("currentUser") Users user) {
        accessCheck.check(user, "admin");
        return suppliersService.updateSupplier(id, request.getName());
    }
}
