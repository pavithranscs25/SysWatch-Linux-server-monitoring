package com.syswatch_backend.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "server_metrics")
public class ServerMetric {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "cpu_usage", nullable = false)
    private Double cpuUsage;

    @Column(name = "memory_usage", nullable = false)
    private Double memoryUsage;

    @Column(name = "disk_usage", nullable = false)
    private Double diskUsage;

    @Column(name = "nginx_status", nullable = false)
    private String nginxStatus;

    @Column(name = "active_connections")
    private Integer activeConnections;

    @Column(name = "recorded_at")
    private LocalDateTime recordedAt;

    public LocalDateTime getRecordedAt() {
        return recordedAt;
    }

    public Double getCpuUsage() {
        return cpuUsage;
    }

    public Double getMemoryUsage() {
        return memoryUsage;
    }

    public Double getDiskUsage() {
        return diskUsage;
    }

    public ServerMetric() {
    }

    public ServerMetric(
            Double cpuUsage,
            Double memoryUsage,
            Double diskUsage,
            String nginxStatus,
            Integer activeConnections,
            LocalDateTime recordedAt
    ) {
        this.cpuUsage = cpuUsage;
        this.memoryUsage = memoryUsage;
        this.diskUsage = diskUsage;
        this.nginxStatus = nginxStatus;
        this.activeConnections = activeConnections;
        this.recordedAt = recordedAt;
    }
}