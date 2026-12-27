package com.syswatch_backend.backend.service;

import com.syswatch_backend.backend.entity.ServerMetric;
import com.syswatch_backend.backend.repository.ServerMetricRepository;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class MetricIngestionService {

    private final ServerMetricRepository repository;

    @Value("${syswatch.logs-dir}")
    private String logsDirectory;

    private final DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    public MetricIngestionService(ServerMetricRepository repository) {
        this.repository = repository;
    }

    @Scheduled(fixedDelay = 10000)
    public void ingestMetrics() {

        Path filePath = Path.of(logsDirectory, "metrics.log");

        if (!Files.exists(filePath)) {
            return;
        }

        CSVFormat format = CSVFormat.DEFAULT.builder()
                .setHeader()
                .setSkipHeaderRecord(true)
                .build();

        try (
                BufferedReader reader = Files.newBufferedReader(
                        filePath, StandardCharsets.UTF_8);

                CSVParser parser = format.parse(reader)
        ) {

            for (CSVRecord record : parser) {

                LocalDateTime timestamp = LocalDateTime.parse(
                        record.get("timestamp"), formatter);

                // Prevent duplicate database entries
                if (repository.existsByRecordedAt(timestamp)) {
                    continue;
                }

                ServerMetric metric = new ServerMetric(
                        Double.parseDouble(record.get("cpu_usage")),
                        Double.parseDouble(record.get("ram_usage")),
                        Double.parseDouble(record.get("disk_usage")),
                        record.get("nginx_status"),
                        Integer.parseInt(record.get("active_connections")),
                        timestamp
                );

                repository.save(metric);

                System.out.println(
                        "Metric saved to MySQL: " + timestamp);
            }

        } catch (IOException e) {
            throw new RuntimeException(
                    "Unable to ingest metrics.log", e);
        }
    }
}