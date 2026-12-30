package com.wtn.fallback.client;

import com.wtn.fallback.dto.CourseDto;

public interface CourseClient {
    CourseDto getCourseByDepartment(String department);
}
