import { Component, OnDestroy, OnInit } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-session-timer',
  standalone: true,
  template: `<div style="background:#ccfbf1;padding:1rem;border-radius:8px;margin-top:1rem;">Active Timer: <strong>{{ seconds }}s</strong></div>`
})
export class SessionTimerComponent implements OnInit, OnDestroy {
  seconds = 0;
  private sub?: Subscription;

  ngOnInit(): void {
    console.log('[SessionTimer] ngOnInit: Subscribing to RxJS interval');
    this.sub = interval(1000).subscribe((tick) => {
      this.seconds = tick + 1;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    console.log('[SessionTimer] ngOnDestroy: Unsubscribed cleanly (no memory leak)');
  }
}
