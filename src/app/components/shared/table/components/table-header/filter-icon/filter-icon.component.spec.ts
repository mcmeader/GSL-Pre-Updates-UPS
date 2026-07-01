import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FilterIconComponent } from './filter-icon.component';

describe('FilterIconComponent', () => {
  let component: FilterIconComponent;
  let fixture: ComponentFixture<FilterIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FilterIconComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FilterIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clearFilter', () => {
    it('should emit event on clicking filter if not disabled', () => {
      const filterSpy = spyOn(component.clearFilterEvent, 'emit');
      component.isDisabled = false;
      component.clearFilter();
      expect(filterSpy).toHaveBeenCalled();
    });

    it('should NOT emit event on clicking filter if disabled', () => {
      const filterSpy = spyOn(component.clearFilterEvent, 'emit');
      component.isDisabled = true;
      component.clearFilter();
      expect(filterSpy).toHaveBeenCalledTimes(0);
    });
  });
});
