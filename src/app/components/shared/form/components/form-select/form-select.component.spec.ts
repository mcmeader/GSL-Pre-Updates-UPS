import { forwardRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

import { FormSelectComponent } from './form-select.component';

describe('FormSelectComponent', () => {
  let component: FormSelectComponent;
  let fixture: ComponentFixture<FormSelectComponent>;
  const mockOption = [
    {
      label: 'option 1',
      value: '1',
    },
    {
      label: 'option 2',
      value: '2',
    },
  ];
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormSelectComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [FormsModule, NgSelectModule],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: forwardRef(() => FormSelectComponent),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormSelectComponent);
    component = fixture.componentInstance;
    fixture.debugElement.injector.get(NG_VALUE_ACCESSOR);
    component.options = mockOption;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should check selectedOption value', () => {
    component.writeValue('S2C');
    expect(component.selectedOption).toBe('S2C');
  });
  it('should call onModelChange method and check modal value', () => {
    const spy = spyOn(component, 'onChange');
    component.onModelChange('Forecast/ S2C');
    expect(component.selectedOption).toBe('Forecast/ S2C');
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
  it('should call ngOnChanges and check options', () => {
    const changedOption = [...mockOption, { label: 'option 3', value: '3' }];
    const mockData = {
      options: {
        previousValue: [],
        firstChange: false,
        currentValue: changedOption,
        isFirstChange: () => false,
      },
    };
    component.ngOnChanges(mockData);
    expect(component.options).toEqual(changedOption);
  });
});
