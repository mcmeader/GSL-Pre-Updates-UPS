import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMultiselectDropdownComponent } from './form-multiselect-dropdown.component';

describe('FormMultiselectDropdownComponent', () => {
  let component: FormMultiselectDropdownComponent;
  let fixture: ComponentFixture<FormMultiselectDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormMultiselectDropdownComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormMultiselectDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('statusChangeForDropdownEvent', () => {
    it('should emit status change event', () => {
      spyOn(component.statusChangeEvent, 'emit');
      component.statusChangeForDropdownEvent();
      expect(component.statusChangeEvent.emit).toHaveBeenCalled();
    });
  });

  describe('selectAllCheckboxesEvent', () => {
    it('should emit select all event', () => {
      spyOn(component.selectAllEvent, 'emit');
      component.selectAllCheckboxesEvent();
      expect(component.selectAllEvent.emit).toHaveBeenCalled();
    });
  });
});
