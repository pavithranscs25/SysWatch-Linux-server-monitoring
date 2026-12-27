package com.syswatch_backend.backend.dto;

import java.time.LocalDateTime;

public record AlertResponse(
        LocalDateTime timestamp,
        String level,
        String message
) {
}
