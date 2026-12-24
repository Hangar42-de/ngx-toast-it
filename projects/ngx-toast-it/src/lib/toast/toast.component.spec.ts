import {describe, it, expect} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {CommonModule} from '@angular/common';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {ToastComponent} from './toast.component';
import {ProgressBarComponent} from '../progress-bar/progress-bar.component';
import {Toast, ToastType, ToastConfig} from '../toast.model';
describe('ToastComponent', () => {
  it('renders actual toast with icon and emits dismissal', async () => {
    await TestBed.configureTestingModule({imports: [ToastComponent, ProgressBarComponent, CommonModule, FontAwesomeModule]}).compileComponents();
    const fixture = TestBed.createComponent(ToastComponent);
    fixture.componentRef.setInput('toast', new Toast({type: ToastType.success, heading: 'Great', message: 'Message', timeout: 0}));
    fixture.componentRef.setInput('config', new ToastConfig());
    fixture.componentRef.setInput('toastCount', 2);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Great');
    expect(fixture.nativeElement.querySelector('fa-icon svg')).toBeTruthy();
    let dismissed = false;
    fixture.componentInstance.destroyEmitter.subscribe(() => dismissed = true);
    fixture.nativeElement.querySelector('.toast').click();
    expect(dismissed).toBe(true);
  });
});
