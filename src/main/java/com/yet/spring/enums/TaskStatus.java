package com.yet.spring.enums;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

public enum TaskStatus {

    PENDING("ожидается"),
    IN_PROGRESS("в выполнении"),
    COMPLETED("выполнено");

    private final String databaseValue;

    TaskStatus(String databaseValue) {
        this.databaseValue = databaseValue;
    }

    public String getDatabaseValue() {
        return databaseValue;
    }

    @Converter
    public static class DatabaseConverter
            implements AttributeConverter<TaskStatus, String> {

        @Override
        public String convertToDatabaseColumn(TaskStatus status) {
            return status == null ? null : status.databaseValue;
        }

        @Override
        public TaskStatus convertToEntityAttribute(String value) {
            if (value == null) {
                return null;
            }

            for (TaskStatus status : TaskStatus.values()) {
                if (status.databaseValue.equals(value)) {
                    return status;
                }
            }

            throw new IllegalArgumentException(
                    "Неизвестный статус задачи: " + value
            );
        }
    }
}