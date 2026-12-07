package com.yet.spring.controller;

import com.yet.spring.DTO.CheeseBatchesRequest;
import com.yet.spring.entity.CheeseBatches;
import com.yet.spring.service.CheeseBatchesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cheese")
public class CheeeseBatchesController {

    @Autowired
    private CheeseBatchesService cheeseBatchesService;

    @GetMapping
    public List<CheeseBatches> getCheeseBatches() {
        return cheeseBatchesService.getCheeseBatches();
    }

    @PostMapping
    public void addNewCheeseBatches(@RequestBody CheeseBatchesRequest request) {
        cheeseBatchesService.addCheeseBatches(request);
    }

    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateCheeseBatch(@PathVariable Long id,
                                  @RequestBody CheeseBatchesRequest request) {
        cheeseBatchesService.updateCheeseBatch(
                id, request.getWeight(), request.getLocation());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCheeseBatch(@PathVariable Long id) {
        cheeseBatchesService.deleteCheeseBatch(id);
    }
}
