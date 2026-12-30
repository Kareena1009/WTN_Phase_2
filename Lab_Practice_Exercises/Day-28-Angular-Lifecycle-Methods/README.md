# Day 28: Angular Lifecycle Methods

## 1. Day Number and Topic Name
**Day 28 — Angular Lifecycle Methods**

## 2. Objective of the Day
Understand the execution order and purpose of all 8 Angular component lifecycle hooks, using them for data loading, input change tracking, and subscription cleanup.

## 3. Concepts Covered
- `ngOnChanges`, `ngOnInit`, `ngDoCheck`, `ngAfterContentInit`, `ngAfterContentChecked`, `ngAfterViewInit`, `ngAfterViewChecked`, `ngOnDestroy`
- `SimpleChanges` inspection
- RxJS `Subscription` cleanup

## 4. Exercises Included
- **Exercise 1**: Understand all 8 lifecycle methods (`exercises/Exercise-1`)
- **Exercise 2**: `ngOnInit()` student loader (`exercises/Exercise-2`)
- **Exercise 3**: `ngOnChanges()` input tracker (`exercises/Exercise-3`)
- **Exercise 4**: `ngOnDestroy()` cleanup (`exercises/Exercise-4`)
- **Exercise 5**: Observe execution via `console.log()` (`exercises/Exercise-5`)

## 5. Problem Statements
Document all 8 lifecycle hooks and implement `ngOnInit()`, `ngOnChanges()`, `ngOnDestroy()`, and `console.log()` observation.

## 6. Technologies and Dependencies Used
- Angular 18.2.0, RxJS 7.8, TypeScript 5.5+

## 7. Explanation of the Solution
Exercises 2–5 isolate each major lifecycle phase so developers can observe exact hook firing order in DevTools Console.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/lifecycle-hooks-guide.md` — Execution order Mermaid diagram
- `exercises/Exercise-4/src/app/session-timer.component.ts` — RxJS unsubscribe in `ngOnDestroy`
- `exercises/Exercise-5/src/app/lifecycle-probe.component.ts` — All 8 hooks logging

## 9. Steps to Run
```bash
cd exercises/Exercise-5   # or Exercise-2..4
npm install && npm start
```

## 10. Expected Output
Browser Console prints hooks 1 through 7 on mount, 1/3/5/7 on `@Input` update, and 8 (`ngOnDestroy`) on unmount.

## 11. Sample Console Output
`1. ngOnChanges() -> 2. ngOnInit() -> 3. ngDoCheck() -> ... -> 8. ngOnDestroy()`

## 12. Screenshots Section
Capture DevTools Console showing numbered lifecycle hook logs.

## 13. What I Learned
- `ngOnChanges` fires before `ngOnInit` when `@Input()` bindings are present, and `ngOnDestroy` is critical for preventing RxJS memory leaks.
