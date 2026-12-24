import {describe, it, expect} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {CommonModule} from '@angular/common';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {ToastContainerComponent} from './toast-container.component';
import {ToastComponent} from '../toast/toast.component';
import {ProgressBarComponent} from '../progress-bar/progress-bar.component';
import {ToastItService} from '../toast-it.service';
import {ToastType} from '../toast.model';
describe('ToastContainerComponent', () => {
  it('renders a service toast, groups overflow and dismisses', async () => {
    await TestBed.configureTestingModule({imports: [ToastContainerComponent, ToastComponent, ProgressBarComponent, CommonModule, NoopAnimationsModule, FontAwesomeModule]}).compileComponents();
    const fixture = TestBed.createComponent(ToastContainerComponent);
    fixture.detectChanges();
    const service = TestBed.inject(ToastItService);
    for(let i=0;i<6;i++) service.createToast({type: ToastType.info, heading:'Toast '+i,message:'Message',timeout:0});
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('lib-toast').length).toBe(5);
    expect(fixture.nativeElement.querySelector('.toast__count').textContent.trim()).toBe('1');
    fixture.nativeElement.querySelector('.toast').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('Toast 0');
    expect(fixture.nativeElement.textContent).toContain('Toast 5');
  });
});
