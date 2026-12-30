package com.wtn.day04.ex2.exception;

public class InvalidMarksException extends RuntimeException {
    public InvalidMarksException(Double marks) {
        super("Invalid marks: " + marks + ". Marks must be between 0 and 100.");
    }
}
