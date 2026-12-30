# Exercise 2: Using GenAI to Explain a Spring Boot Exception & Suggest Debugging Steps

## Scenario 1: `org.hibernate.LazyInitializationException`
### Stack Trace
```text
org.hibernate.LazyInitializationException: failed to lazily initialize a collection of role:
com.wtn.entity.Department.students: could not initialize proxy - no Session
```
### GenAI Root-Cause Explanation
By default, `@OneToMany` collections use `FetchType.LAZY`. When the `Department` entity is returned from a `@Service` method without `@Transactional` (or serialized directly by Jackson in the controller), the Hibernate `Session` is already closed, so accessing `department.getStudents()` fails.

### Debugging & Fix Steps
1. Add `@Transactional(readOnly = true)` on the service method.
2. Prefer mapping entities to a **DTO** inside the service layer rather than returning managed entities directly.
3. Or use a custom JPQL `JOIN FETCH` query when the collection is always needed.

---

## Scenario 2: `org.springframework.dao.DataIntegrityViolationException`
### Stack Trace
```text
org.springframework.dao.DataIntegrityViolationException: could not execute statement
[Unique index or primary key violation: "PUBLIC.UK_EMAIL ON PUBLIC.STUDENTS(EMAIL)"]
```
### GenAI Root-Cause Explanation
A `POST /api/students` request attempted to insert an email that already exists in a `@Column(unique = true)` column without a pre-check or `GlobalExceptionHandler` mapping.

### Fix Applied
Check `studentRepository.existsByEmail(email)` in `StudentService` and throw `DuplicateStudentException` mapped to `409 Conflict` in `@RestControllerAdvice`.
