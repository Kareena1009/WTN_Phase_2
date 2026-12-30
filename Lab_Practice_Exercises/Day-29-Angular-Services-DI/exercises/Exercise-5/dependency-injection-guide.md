# Exercise 5: Understanding Dependency Injection in Angular

## How Angular's Hierarchical Injector Works

```mermaid
flowchart TB
    Root["EnvironmentInjector (providedIn: 'root') — App-wide Singleton"] --> CompA["Component A (uses root singleton)"]
    Root --> CompB["Component B (providers: [LocalService]) — New Instance per Component"]
```

## Key DI Concepts
1. **`@Injectable({ providedIn: 'root' })`**: Registers a tree-shakable singleton across the entire application.
2. **Component-level `providers: [MyService]`**: Creates a fresh instance scoped to that component and its children.
3. **Constructor DI vs `inject()`**: `inject(StudentService)` works cleanly in standalone components, guards, and functional interceptors.
4. **Benefits**: Loose coupling, shared state, and trivial mocking in unit tests (`useValue` / `useClass`).
