import {describe,it,expect} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {ProgressBarComponent} from './progress-bar.component';
describe('ProgressBarComponent', () => {
  it('renders initial zero-width progress for a persistent toast', () => {
    TestBed.configureTestingModule({imports:[ProgressBarComponent]});
    const fixture = TestBed.createComponent(ProgressBarComponent);
    fixture.componentRef.setInput('duration',0);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.progress-bar').style.width).toBe('0%');
  });
});
