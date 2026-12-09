package com.yet.spring.controller;

import com.yet.spring.DTO.MilkBatchesRequest;
import com.yet.spring.entity.MilkBatches;
import com.yet.spring.service.MilkBatchesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/milk")
public class MilkBatchesController {
    @Autowired
    private MilkBatchesService milkBatchesService;

    @GetMapping
    public List<MilkBatches> getMilkBatches() {
        return milkBatchesService.getMilkBatches();
    }

    @PostMapping
    public void addMilkBatches(@RequestBody MilkBatchesRequest request) {
        milkBatchesService.addMilkBatches(request);
    }

    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateMilkBatch(@PathVariable Long id,
                                @RequestBody MilkBatchesRequest request) {
        milkBatchesService.updateMilkBatch(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMilkBatch(@PathVariable Long id) {
        milkBatchesService.deleteMilkBatch(id);
    }
}
