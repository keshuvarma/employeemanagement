package com.example.employee.util;

import java.time.ZoneId;
import java.util.Locale;

public final class I18n {
    public static final ZoneId DEFAULT_ZONE = ZoneId.of("Asia/Kolkata"); // Correct case: "Kolkata"
    public static final Locale DEFAULT_LOCALE = Locale.US;

    private I18n() {
        // Prevent instantiation
    }
}