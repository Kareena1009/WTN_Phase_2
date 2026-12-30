# Exercise 1: Understanding All 8 Angular Lifecycle Methods

```mermaid
flowchart TD
    A["1. ngOnChanges(changes)"] --> B["2. ngOnInit()"]
    B --> C["3. ngDoCheck()"]
    C --> D["4. ngAfterContentInit()"]
    D --> E["5. ngAfterContentChecked()"]
    E --> F["6. ngAfterViewInit()"]
    F --> G["7. ngAfterViewChecked()"]
    G -->|"On @Input/State Change"| A
    G -->|"On Destroy"| H["8. ngOnDestroy()"]
```

| Hook | Runs When | Common Use Case |
| :--- | :--- | :--- |
| `ngOnChanges()` | Before `ngOnInit()` and whenever `@Input()` changes | Reacting to parent input updates (`SimpleChanges`) |
| `ngOnInit()` | Once after first `ngOnChanges()` | Fetching initial student data from services/APIs |
| `ngDoCheck()` | Every change detection cycle | Custom change detection |
| `ngAfterContentInit()` | Once after `<ng-content>` projection | Initializing projected content |
| `ngAfterContentChecked()` | After every check of projected content | Inspecting projected content updates |
| `ngAfterViewInit()` | Once after component's view & child views initialize | Accessing `@ViewChild` DOM elements |
| `ngAfterViewChecked()` | After every check of component's view | Post-render measurements |
| `ngOnDestroy()` | Right before Angular destroys the component | Clearing `setInterval`, unsubscribing RxJS Observables |
