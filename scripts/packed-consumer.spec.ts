import { TestBed } from '@angular/core/testing';
import { ApplicationRef } from '@angular/core';
import { ToastItModule, ToastItService, Toast, ToastConfig, ToastType, ToastPosition } from '@hangar42/ngx-toast-it';
import { describe,it,expect } from 'vitest';
describe('real packed Angular 22 libraries', () => {
 it('initializes the public NgModule, renders emitted toast and dismisses it', async () => {
   TestBed.configureTestingModule({imports:[ToastItModule]});
   const service = TestBed.inject(ToastItService);
   const app = TestBed.inject(ApplicationRef);
   app.tick();
   service.setConfig(new ToastConfig({position:ToastPosition.bottomLeft}));
   await new Promise(resolve=>setTimeout(resolve,10));
   service.activeToasts$.next(new Toast({type:ToastType.success, heading:'Packed',message:'Consumer',timeout:0}));
   app.tick();
   await new Promise(resolve=>setTimeout(resolve,10));
   app.tick();
   const toast=document.querySelector('lib-toast');
   expect(toast?.textContent).toContain('Packed');
   expect(toast.querySelector('fa-icon svg')).toBeTruthy();
   expect(document.querySelector('.toast-container--bottom-left')).toBeTruthy();
   (toast.querySelector('.toast') as HTMLElement).click();
   app.tick();
   await new Promise(resolve=>setTimeout(resolve,400));
   app.tick();
   expect(document.querySelector('lib-toast')).toBeNull();
 });
});
