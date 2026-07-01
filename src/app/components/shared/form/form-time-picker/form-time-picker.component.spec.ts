import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { FormTimePickerComponent } from './form-time-picker.component';

describe('FormTimePickerComponent', () => {
  let component: FormTimePickerComponent;
  let fixture: ComponentFixture<FormTimePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTimePickerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormTimePickerComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      controlName: new FormControl(''),
    });
    component.control = 'controlName';
    component.headerText = '';
    component.defaultStartTime = '';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('inputChanged', () => {
    it('should update the form when controlName is updated', () => {
      component.inputChanged('11:00');
      expect(component.form().get('controlName')?.value).toBe('11:00');
    });
  });
});
