import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterIconComponent } from './filter-icon.component';

describe('FilterIconComponent', () => {
  let component: FilterIconComponent;
  let fixture: ComponentFixture<FilterIconComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [FilterIconComponent],
    }).compileComponents();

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
