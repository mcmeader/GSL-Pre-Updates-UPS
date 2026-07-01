// import { forwardRef, NO_ERRORS_SCHEMA } from '@angular/core';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

// import { FormCheckboxComponent } from './form-checkbox.component';

// describe('FormCheckboxComponent', () => {
//   let component: FormCheckboxComponent;
//   let fixture: ComponentFixture<FormCheckboxComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [FormCheckboxComponent],
//       imports: [FormsModule],
//       providers: [
//         {
//           provide: NG_VALUE_ACCESSOR,
//           multi: true,
//           useExisting: forwardRef(() => FormCheckboxComponent),
//         },
//       ],
//       schemas: [NO_ERRORS_SCHEMA],
//     }).compileComponents();
//   });
//   beforeEach(() => {
//     fixture = TestBed.createComponent(FormCheckboxComponent);
//     component = fixture.componentInstance;
//     fixture.debugElement.injector.get(NG_VALUE_ACCESSOR);
//     fixture.detectChanges();
//   });
//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
//   it('should check checkbox', () => {
//     component.writeValue(true);
//     expect(component.checked).toBeTrue();
//   });
//   it('should call onModelChange method and check modal value', () => {
//     const spy = spyOn(component, 'onChange');
//     component.onModelChange(false);
//     expect(component.checked).toBeFalse();
//     expect(spy).toHaveBeenCalled();
//   });
//   it('should call registerOnChange method and check onChange value', () => {
//     const mockFn = () => {
//       return false;
//     };
//     component.registerOnChange(mockFn);
//     expect(component.checked).toBeFalse();
//     expect(component.onChange).toBe(mockFn);
//   });
//   it('should call registerOnTouched method and check onChange value', () => {
//     const mockFn = () => {
//       return false;
//     };
//     component.registerOnTouched(mockFn);
//     expect(component.checked).toBeFalse();
//     expect(component.onTouch).toBe(mockFn);
//   });
// });
