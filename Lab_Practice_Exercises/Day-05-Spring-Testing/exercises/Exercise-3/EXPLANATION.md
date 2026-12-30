# Exercise 3: Unit Testing with Mockito

## Objective
Isolate `StudentService` from its `StudentRepository` dependency using Mockito annotations and stubbing:
- `@ExtendWith(MockitoExtension.class)`
- `@Mock` on `StudentRepository`
- `@InjectMocks` on `StudentService`
- `when(...).thenReturn(...)` for stubbing
- `verify(..., times(1))` and `verify(..., never())` for behavior verification

## Instructions to Execute
```bash
mvn test
```

## Sample Output
```text
Tests run: 5, Failures: 0, Errors: 0, Skipped: 0
```
