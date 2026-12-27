package com.syswatch_backend.backend.dto;

import java.time.LocalDateTime;

public record MetricResponse(
        LocalDateTime timestamp,
        double cpuUsage,
        double ramUsage,
        double diskUsage,
        String uptime
) {
}
