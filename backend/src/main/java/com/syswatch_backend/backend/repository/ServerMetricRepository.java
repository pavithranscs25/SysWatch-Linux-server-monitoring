package com.syswatch_backend.backend.repository;

import com.syswatch_backend.backend.entity.ServerMetric;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ServerMetricRepository
        extends JpaRepository<ServerMetric, Long> {

    boolean existsByRecordedAt(LocalDateTime recordedAt);

    List<ServerMetric> findTop20ByOrderByRecordedAtDesc();
}