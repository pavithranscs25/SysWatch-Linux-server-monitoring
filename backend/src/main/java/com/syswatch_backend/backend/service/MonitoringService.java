package com.syswatch_backend.backend.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.syswatch_backend.backend.dto.AlertResponse;
import com.syswatch_backend.backend.dto.MetricResponse;

import com.syswatch_backend.backend.entity.ServerMetric;
import com.syswatch_backend.backend.repository.ServerMetricRepository;

@Service
public class MonitoringService {

    private final ServerMetricRepository serverMetricRepository;

    @Value("${syswatch.logs-dir}")
    private String logsDirectory;

    public MonitoringService(ServerMetricRepository serverMetricRepository) {
        this.serverMetricRepository = serverMetricRepository;
    }

    private final DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");


    // Read system metrics from metrics.log
    public List<MetricResponse> getMetrics() {

        List<ServerMetric> metrics =
                serverMetricRepository.findTop20ByOrderByRecordedAtDesc();

        return metrics.stream()
                .map(metric -> new MetricResponse(
                        metric.getRecordedAt(),
                        metric.getCpuUsage(),
                        metric.getMemoryUsage(),
                        metric.getDiskUsage(),
                        "N/A"
                ))
                .toList();
    }


    // Read incidents from nginx_alerts.log
    public List<AlertResponse> getAlerts() {

        List<AlertResponse> alerts = new ArrayList<>();

        Path filePath = Path.of(logsDirectory, "nginx_alerts.log");

        if (!Files.exists(filePath)) {
            return alerts;
        }

        try {

            List<String> lines = Files.readAllLines(
                    filePath, StandardCharsets.UTF_8);

            for (String line : lines) {

                String[] parts = line.split("\\s+-\\s+", 3);

                if (parts.length != 3) {
                    continue;
                }

                AlertResponse alert = new AlertResponse(
                        LocalDateTime.parse(parts[0], formatter),
                        parts[1],
                        parts[2]
                );

                alerts.add(alert);
            }

        } catch (IOException e) {
            throw new RuntimeException("Unable to read nginx_alerts.log", e);
        }

        int start = Math.max(0, alerts.size() - 20);

        return new ArrayList<>(alerts.subList(start, alerts.size()));
    }
}
