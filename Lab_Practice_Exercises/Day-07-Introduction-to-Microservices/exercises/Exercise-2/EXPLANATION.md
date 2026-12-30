# Exercise 2 — Identify Dependencies Between Modules

## Overview

Before decomposing a monolith into microservices, we must carefully map every compile-time, runtime, and database dependency between modules. This exercise analyzes the four modules built in Exercise 1:

- `department` (`com.wtn.monolith.department`)
- `student` (`com.wtn.monolith.student`)
- `course` (`com.wtn.monolith.course`)
- `marks` (`com.wtn.monolith.marks`)

Refer to [module-dependencies.md](./module-dependencies.md) for the complete dependency matrix, Mermaid graph, tight-coupling pain points, and refactoring candidates.

## Sample Analysis Output

```text
Root / Leaf Module      : Department Module (0 outgoing dependencies, 2 incoming dependencies)
Mid-Tier Modules        : Student Module -> Department; Course Module -> Department
Composite / Top Module  : Marks Module -> Student, Course (transitive -> Department)
Database Coupling       : 4 foreign key constraints inside shared schema `student_monolith_db`
Recommended Split Order : 1) Student Service, 2) Course Service, 3) Marks Service (Day 08)
```

## How to Use / Run This Exercise

This is an architecture analysis exercise paired directly with the runnable code in `../Exercise-1`.
To inspect actual imports across modules in PowerShell:
```powershell
Select-String -Path "..\Exercise-1\src\main\java\com\wtn\monolith\**\*.java" -Pattern "import com\.wtn\.monolith\."
```
In Bash:
```bash
grep -rn "import com\.wtn\.monolith\." ../Exercise-1/src/main/java/com/wtn/monolith/
```
