package com.wtn.monolith.department;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "departments")
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "department_id")
    private Long departmentId;

    @NotBlank(message = "Department name is required")
    @Column(name = "department_name", nullable = false, unique = true, length = 100)
    private String departmentName;

    @NotBlank(message = "HOD name is required")
    @Column(name = "hod_name", nullable = false, length = 100)
    private String hodName;

    @NotBlank(message = "Building is required")
    @Column(name = "building", nullable = false, length = 100)
    private String building;

    public Department() {}

    public Department(Long departmentId, String departmentName, String hodName, String building) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.hodName = hodName;
        this.building = building;
    }

    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }

    public String getDepartmentName() { return departmentName; }
    public void setDepartmentName(String departmentName) { this.departmentName = departmentName; }

    public String getHodName() { return hodName; }
    public void setHodName(String hodName) { this.hodName = hodName; }

    public String getBuilding() { return building; }
    public void setBuilding(String building) { this.building = building; }
}
