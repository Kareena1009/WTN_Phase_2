# Exercise 4: GenAI Service Code Review & Refactoring

## Review Findings Summary

| Severity | Finding in `BeforeStudentService` | Refactoring Applied in `AfterStudentService` |
| :--- | :--- | :--- |
| High | Field `@Autowired` makes unit testing harder | Switched to constructor injection |
| High | Swallowing `Exception` and returning `null` | Throws `NoSuchElementException` / `IllegalArgumentException` |
| Medium | `System.out.println` used for errors | Replaced with SLF4J `Logger` |
| Medium | Missing `@Transactional(readOnly = true)` | Added read-only transaction boundary |
