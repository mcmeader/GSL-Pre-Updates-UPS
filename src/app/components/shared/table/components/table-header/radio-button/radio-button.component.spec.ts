import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { RadioButtonComponent } from './radio-button.component';

describe('RadioButtonComponent', () => {
  let component: RadioButtonComponent;
  let fixture: ComponentFixture<RadioButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('valueChange', () => {
    it('should emit event on radio button value change', () => {
      const radioSpy = vi.spyOn(component.buttonChange, 'emit');
      const event = 'test' as unknown as Event;
      component.valueChange(event);
      expect(radioSpy).toHaveBeenCalledWith(event);
    });
  });
});
