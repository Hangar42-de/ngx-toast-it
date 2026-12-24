import {Component, Input, OnInit, ChangeDetectorRef, DestroyRef, inject} from '@angular/core';
import {interval} from 'rxjs';
import {take} from 'rxjs/operators';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

const FACTOR_SECONDS_TO_MS = 1000;
const REFRESH_RATE = 30; // ~33hz

@Component({
  standalone: true,
  selector: 'lib-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.scss']
})
export class ProgressBarComponent implements OnInit {

  @Input() progress: number = 0;
  @Input() duration: number;

  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  constructor() {
  }

  ngOnInit() {
    this.calculateDuration();
  }

  private calculateDuration() {
    if (!this.duration) {
      return;
    }

    const amountOfMarblesUntilFinished = this.duration * FACTOR_SECONDS_TO_MS / REFRESH_RATE;
    const amountOfPercentageOfEachMarble = 100 / amountOfMarblesUntilFinished;

    interval(REFRESH_RATE)
      .pipe(take(Math.ceil(amountOfMarblesUntilFinished)), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.progress = Math.min(100, this.progress + amountOfPercentageOfEachMarble);
        this.cdr.markForCheck();
      });
  }
}
