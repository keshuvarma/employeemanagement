package com.example.employee.util;

import java.sql.Timestamp;
import java.time.OffsetDateTime;

public final class  DateUtility {

	public static OffsetDateTime toOffsetDateTime(Timestamp timestamp) {
        return timestamp == null? null: OffsetDateTime.ofInstant(timestamp.toInstant(), I18n.DEFAULT_ZONE); // or desired offset
    }
}

