import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { InputChangeEventDetail } from '@ionic/angular';
import { HeaderSearchComponent } from './header-search.component';

describe('HeaderSearchComponent', () => {
  let component: HeaderSearchComponent;
  let fixture: ComponentFixture<HeaderSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderSearchComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clearSearch', () => {
    it('should clear input value when clicking clear', () => {
      component.input = { value: 'test' } as any;
      component.clearSearch();
      expect(component.input.value).toEqual('');
    });
  });

  describe('sendTextChange', () => {
    it('should emit searched text event on text change', () => {
      const searchSpy = spyOn(component.emitTextChange, 'emit');
      const event = 'test' as unknown as CustomEvent<InputChangeEventDetail>;
      component.sendTextChange(event);
      expect(searchSpy).toHaveBeenCalledWith(event);
    });
  });

  describe('displayUppercase style binding', () => {
    it('should apply uppercase text transform when displayUppercase is true', () => {
      component.displayUppercase = true;
      fixture.detectChanges();

      const inputEl: HTMLElement = fixture.nativeElement.querySelector('ion-input');

      expect(inputEl.style.textTransform).toBe('uppercase');
    });

    it('should not apply text transform when displayUppercase is false', () => {
      component.displayUppercase = false;
      fixture.detectChanges();

      const inputEl: HTMLElement = fixture.nativeElement.querySelector('ion-input');

      expect(inputEl.style.textTransform).toBe('');
    });
  });
});
