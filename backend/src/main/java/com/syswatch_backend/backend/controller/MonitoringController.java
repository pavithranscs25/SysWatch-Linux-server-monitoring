package com.syswatch_backend.backend.controller;

import com.syswatch_backend.backend.dto.AlertResponse;
import com.syswatch_backend.backend.dto.MetricResponse;
import com.syswatch_backend.backend.service.MonitoringService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/monitoring")
@CrossOrigin(origins = "http://localhost:5173")
public class MonitoringController {

    private final MonitoringService monitoringService;

    public MonitoringController(MonitoringService monitoringService) {
        this.monitoringService = monitoringService;
    }

    @GetMapping("/metrics")
    public List<MetricResponse> getMetrics() {
        return monitoringService.getMetrics();
    }

    @GetMapping("/alerts")
    public List<AlertResponse> getAlerts() {
        return monitoringService.getAlerts();
    }
}