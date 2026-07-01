import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FormTimePickerComponent } from './form-time-picker.component';

describe('FormTimePickerComponent', () => {
  let component: FormTimePickerComponent;
  let fixture: ComponentFixture<FormTimePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormTimePickerComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormTimePickerComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      controlName: new FormControl(''),
    });
    component.control = 'controlName';
    component.headerText = 'Test Header';
    component.defaultStartTime = '08:00';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Component Initialization', () => {
    it('should have default icon set to CLOCK', () => {
      expect(component.icon).toBe(component.CONSTS.CLOCK);
    });

    it('should have default required set to true', () => {
      expect(component.required).toBeTrue();
    });

    it('should have default altIconSpacing set to false', () => {
      expect(component.altIconSpacing).toBeFalse();
    });

    it('should set placeholderText to defaultStartTime by default', () => {
      const newComponent = new FormTimePickerComponent();
      expect(newComponent.placeholderText).toBe(newComponent.defaultStartTime);
    });
  });

  describe('Input Properties', () => {
    it('should accept custom headerText', () => {
      component.headerText = 'Custom Header';
      expect(component.headerText).toBe('Custom Header');
    });

    it('should accept custom icon', () => {
      component.icon = 'custom-icon.svg';
      expect(component.icon).toBe('custom-icon.svg');
    });

    it('should accept custom defaultStartTime', () => {
      component.defaultStartTime = '09:30';
      expect(component.defaultStartTime).toBe('09:30');
    });

    it('should accept custom required flag', () => {
      component.required = false;
      expect(component.required).toBeFalse();
    });

    it('should accept custom altIconSpacing flag', () => {
      component.altIconSpacing = true;
      expect(component.altIconSpacing).toBeTrue();
    });
  });

  describe('inputChanged', () => {
    it('should update the form control value', () => {
      component.inputChanged('10:30');
      expect(component.form.get('controlName')?.value).toBe('10:30');
    });

    it('should mark the form control as touched', () => {
      component.inputChanged('10:30');
      expect(component.form.get('controlName')?.touched).toBeTrue();
    });

    it('should mark the form control as dirty', () => {
      component.inputChanged('10:30');
      expect(component.form.get('controlName')?.dirty).toBeTrue();
    });

    it('should emit inputChangedEvent with the new value', () => {
      spyOn(component.inputChangedEvent, 'emit');
      component.inputChanged('10:30');
      expect(component.inputChangedEvent.emit).toHaveBeenCalledWith('10:30');
    });

    it('should handle empty string value', () => {
      component.inputChanged('');
      expect(component.form.get('controlName')?.value).toBe('');
      expect(component.form.get('controlName')?.dirty).toBeTrue();
    });

    it('should handle 24-hour format time', () => {
      component.inputChanged('23:59');
      expect(component.form.get('controlName')?.value).toBe('23:59');
    });

    it('should handle midnight time (00:00)', () => {
      component.inputChanged('00:00');
      expect(component.form.get('controlName')?.value).toBe('00:00');
    });
  });

  describe('Form Integration', () => {
    it('should work with form controls that have validators', () => {
      component.form = new FormGroup({
        controlName: new FormControl('', [Validators.required]),
      });
      component.control = 'controlName';

      component.inputChanged('12:00');
      expect(component.form.get('controlName')?.valid).toBeTrue();
    });

    it('should not throw error when form control does not exist', () => {
      component.control = 'nonExistentControl';
      expect(() => component.inputChanged('10:30')).not.toThrow();
    });

    it('should update pristine state after input change', () => {
      expect(component.form.get('controlName')?.pristine).toBeTrue();
      component.inputChanged('10:30');
      expect(component.form.get('controlName')?.pristine).toBeFalse();
    });
  });

  describe('Event Emission', () => {
    it('should emit event multiple times for multiple changes', () => {
      spyOn(component.inputChangedEvent, 'emit');

      component.inputChanged('10:00');
      component.inputChanged('11:00');
      component.inputChanged('12:00');

      expect(component.inputChangedEvent.emit).toHaveBeenCalledTimes(3);
    });

    it('should emit correct values in sequence', () => {
      const emittedValues: string[] = [];
      component.inputChangedEvent.subscribe((value: string) => {
        emittedValues.push(value);
      });

      component.inputChanged('10:00');
      component.inputChanged('11:00');

      expect(emittedValues).toEqual(['10:00', '11:00']);
    });
  });
});
