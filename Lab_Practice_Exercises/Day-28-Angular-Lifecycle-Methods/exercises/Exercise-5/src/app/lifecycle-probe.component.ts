import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-probe',
  standalone: true,
  template: `<div style="background:#eef2ff;padding:1rem;border-radius:8px;margin-top:1rem;">Probe Active for: <strong>{{ studentName }}</strong> (check Browser Console)</div>`
})
export class LifecycleProbeComponent
  implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() studentName = '';

  ngOnChanges(changes: SimpleChanges): void { console.log('1. ngOnChanges()', changes); }
  ngOnInit(): void { console.log('2. ngOnInit()'); }
  ngDoCheck(): void { console.log('3. ngDoCheck()'); }
  ngAfterContentInit(): void { console.log('4. ngAfterContentInit()'); }
  ngAfterContentChecked(): void { console.log('5. ngAfterContentChecked()'); }
  ngAfterViewInit(): void { console.log('6. ngAfterViewInit()'); }
  ngAfterViewChecked(): void { console.log('7. ngAfterViewChecked()'); }
  ngOnDestroy(): void { console.log('8. ngOnDestroy()'); }
}
