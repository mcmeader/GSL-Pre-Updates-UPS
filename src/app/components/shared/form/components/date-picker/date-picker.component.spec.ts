import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { DatePickerComponent } from './date-picker.component';

describe('DatePickerComponent', () => {
  let component: DatePickerComponent;
  let fixture: ComponentFixture<DatePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        DatePickerComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [provideNativeDateAdapter()],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(DatePickerComponent);
    component = fixture.componentInstance;
    fixture.debugElement.injector.get(NG_VALUE_ACCESSOR);
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should check date value', () => {
    const date = new Date('25-04-2023');
    component.writeValue(date);
    expect(component.date).toBe(date);
  });
  it('should call onModelChange method and check modal value', () => {
    const spy = spyOn(component, 'onChange');
    const date = new Date('26-04-2023');
    component.onModelChange(date);
    expect(component.date).toBe(date);
    expect(spy).toHaveBeenCalled();
  });
  it('should call registerOnChange method and check onChange value', () => {
    const mockFn = () => {
      return '';
    };
    component.registerOnChange(mockFn);
    expect(component.onChange).toBe(mockFn);
  });
  it('should call registerOnTouched method and check onChange value', () => {
    const mockFn = () => {
      return '';
    };
    component.registerOnTouched(mockFn);
    expect(component.onTouch).toBe(mockFn);
  });
});
