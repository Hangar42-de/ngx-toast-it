import {describe, it, expect} from 'vitest';
import {ToastItService} from './toast-it.service';
import {Toast, ToastConfig, ToastType, ToastPosition} from './toast.model';
describe('ToastService public API', () => {
  it('emits model objects with defaults and retains writable subjects', () => {
    const service = new ToastItService();
    const seen: Toast[] = [];
    const configs: ToastConfig[] = [];
    service.activeToasts$.subscribe(t => seen.push(t));
    service.activeConfig$.subscribe(c => configs.push(c));
    const input = {type: ToastType.success, heading: 'heading', message: 'message'};
    service.createToast(input);
    service.activeToasts$.next(new Toast({...input, timeout: 0}));
    service.setConfig({position: ToastPosition.bottomLeft});
    service.activeConfig$.next(new ToastConfig());
    expect(seen).toEqual([new Toast(input), new Toast({...input, timeout: 0})]);
    expect(seen[0]).toBeInstanceOf(Toast);
    expect(seen[0].timeout).toBe(5);
    expect(configs[0]).toBeInstanceOf(ToastConfig);
    expect(configs[0].groupingThreshold).toBe(5);
    expect(configs[1].position).toBe(ToastPosition.topRight);
  });
});
