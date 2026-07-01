import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FromToDateComponent } from './from-to-date.component';

describe('FromToDateComponent', () => {
  let component: FromToDateComponent;
  let fixture: ComponentFixture<FromToDateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FromToDateComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FromToDateComponent);
    component = fixture.componentInstance;
    component.fromControl = '1';
    component.toControl = '2';
    component.formGroupValue = new FormGroup({
      ['1']: new FormControl(new Date()),
      ['2']: new FormControl(new Date()),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set curr, min and max dates', () => {
      const currTime = new Date();
      component.ngOnInit();
      expect(component.currDate).toEqual(currTime);
      expect(component.minDate.getDate()).toEqual(
        new Date(
          currTime.getFullYear(),
          currTime.getMonth(),
          currTime.getDate() - 30,
        ).getDate(),
      );
      expect(component.maxDate.getDate()).toEqual(
        new Date(
          currTime.getFullYear(),
          currTime.getMonth(),
          currTime.getDate() + 14,
        ).getDate(),
      );
    });
  });

  describe('updateValue', () => {
    it('should reset errors if valid from date and to date', () => {
      const currDate = new Date();
      component.formGroupValue.get('1')?.setValue(new Date());
      component.formGroupValue
        .get('2')
        ?.setValue(
          new Date(
            currDate.getFullYear(),
            currDate.getMonth(),
            currDate.getDate() + 2,
          ),
        );
      component.formGroupValue.setErrors({ ['invalidDate']: true });
      component.updateValue();
      expect(component.formGroupValue.hasError('invalid')).toBeFalse();
    });

    it('should set error to invalid date if from date is after to date', () => {
      const currDate = new Date();
      component.formGroupValue.get('1')?.setValue(new Date());
      component.formGroupValue
        .get('2')
        ?.setValue(
          new Date(
            currDate.getFullYear(),
            currDate.getMonth(),
            currDate.getDate() - 2,
          ),
        );
      component.formGroupValue.updateValueAndValidity();
      component.updateValue();
      expect(component.formGroupValue.hasError('invalidDate')).toBeTrue();
    });
  });
});
