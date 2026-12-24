import {CommonModule} from '@angular/common';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {ProgressBarComponent} from '../progress-bar/progress-bar.component';
import {Component, EventEmitter, Input, OnInit, OnDestroy, Output} from '@angular/core';
import {Toast, ToastConfig} from '../toast.model';
import {faCheckCircle, faExclamationCircle, faExclamationTriangle, faInfoCircle} from '@fortawesome/free-solid-svg-icons';


const FACTOR_SECONDS_TO_MS = 1000;

@Component({
  standalone: true,
  imports: [CommonModule, FontAwesomeModule, ProgressBarComponent],
  selector: 'lib-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent implements OnInit, OnDestroy {

  public style = {};
  @Input() public toast: Toast;
  @Input() public config: ToastConfig;
  @Input() public toastCount: number;
  @Output() public destroyEmitter = new EventEmitter<void>();

  constructor() {
  }

  ngOnInit() {
    this.startTimer();
  }

  public getIconByType() {
    switch (this.toast.type) {
      case 'toast--success':
        return faCheckCircle;
      case 'toast--info':
        return faInfoCircle;
      case 'toast--warning':
        return faExclamationTriangle;
      case 'toast--error':
        return faExclamationCircle;
    }
  }

  private timer?: ReturnType<typeof setTimeout>;

  ngOnDestroy() {
    clearTimeout(this.timer);
  }

  public destroy = () => {
    clearTimeout(this.timer);
    this.destroyEmitter.emit();
  };

  private startTimer() {
    if (this.toast.timeout === 0) {
      return;
    }

    this.timer = setTimeout(() => this.destroy(), this.toast.timeout * FACTOR_SECONDS_TO_MS);
  }
}
