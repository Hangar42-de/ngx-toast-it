import {CommonModule} from '@angular/common';
import {ToastComponent} from '../toast/toast.component';
import {Component, OnInit, ChangeDetectorRef, DestroyRef, inject} from '@angular/core';
import {ToastItService} from '../toast-it.service';
import {BehaviorSubject} from 'rxjs';
import {Toast, ToastConfig} from '../toast.model';
import {animate, state, style, transition, trigger} from '@angular/animations';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  standalone: true,
  imports: [CommonModule, ToastComponent],
  selector: 'lib-toast-container',
  templateUrl: './toast-container.component.html',
  styleUrls: ['./toast-container.component.scss'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({opacity: 0})),
      transition('void <=> *', animate(300)),
    ]),
  ]
})
export class ToastContainerComponent implements OnInit {

  private activeToasts$ = new BehaviorSubject<Toast[]>([]);
  private toastCountStream$ = new BehaviorSubject<number>(0);

  public config = new ToastConfig();
  public toasts$ = new BehaviorSubject<Toast[]>([]);
  public toastCount$ = this.toastCountStream$.asObservable();

  private readonly destroyRef = inject(DestroyRef);
  constructor(private toastService: ToastItService, private cdr: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.toastService.activeConfig$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(config => this.setConfig(config));
    this.toastService.activeToasts$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(toast => this.insertNewToast(toast));
    this.activeToasts$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(toasts => this.handleIncomingToast(toasts));
  }

  public destroy(index) {
    const newValue = [...this.activeToasts$.getValue()];
    newValue.splice(index, 1);
    this.activeToasts$.next(newValue);
  }

  private insertNewToast(toast) {
    const newValue = [...this.activeToasts$.getValue()];
    newValue.push(toast);
    this.activeToasts$.next(newValue);
  }

  private handleIncomingToast(toasts: Toast[]) {
    const {groupingThreshold} = this.config;
    this.toasts$.next(toasts.slice(0, groupingThreshold));
    this.toastCountStream$.next(Math.max(0, toasts.length - groupingThreshold));
  }

  private setConfig(config: ToastConfig) {
    setTimeout(() => {
      if (this.destroyRef.destroyed) return;
      this.config = config;
      this.handleIncomingToast(this.activeToasts$.getValue());
      this.cdr.markForCheck();
    }, 0);
  }

}
