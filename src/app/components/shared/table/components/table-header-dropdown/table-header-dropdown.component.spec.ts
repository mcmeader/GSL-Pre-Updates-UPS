import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BehaviorSubject } from 'rxjs';
import { STATUS_OPTIONS } from '../../../shared-constants';
import { TableHeaderDropdownComponent } from './table-header-dropdown.component';

describe('TableHeaderDropdownComponent', () => {
  let component: TableHeaderDropdownComponent;
  let fixture: ComponentFixture<TableHeaderDropdownComponent>;
  const testItems = [
    { id: 'a', selected: true },
    { id: 'b', selected: true },
    { id: 'c', selected: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableHeaderDropdownComponent],
      imports: [MatTooltipModule],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableHeaderDropdownComponent);
    component = fixture.componentInstance;
    component.searchResults = [
      { id: 'a', selected: true },
      { id: 'b', selected: true },
      { id: 'c', selected: true },
    ];
    component.resetData = new BehaviorSubject(false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should reset values when resetData input is triggered', () => {
      component.searchResults.forEach((value) => (value.selected = false));
      component.displayedTitle = '';
      component.selectAllModel = false;
      component.ngOnInit();

      component.resetData.next(true);

      expect(component.selectAllModel).toBeTrue();
      expect(component.displayedTitle).toEqual(STATUS_OPTIONS.ALL_SELECTED);
      component.searchResults.forEach((value) =>
        expect(value.selected).toBeTrue(),
      );
    });
  });

  describe('selectAll', () => {
    it('should emit empty string on all select when all checked', fakeAsync(() => {
      const spy = spyOn(component.checkboxesUpdated, 'emit');
      component.searchResults.forEach((item) => {
        item.selected = false;
      });
      component.selectAllModel = true;
      component.selectAll();
      tick();

      expect(spy).toHaveBeenCalledWith('');
      expect(component.checkedData).toEqual(testItems);
      component.searchResults.forEach((item) => {
        expect(item.selected).toBeTrue();
      });
    }));

    it('should emit n/a on all select when all checked', fakeAsync(() => {
      const spy = spyOn(component.checkboxesUpdated, 'emit');
      component.searchResults.forEach((item) => {
        item.selected = true;
      });
      component.selectAllModel = false;

      component.selectAll();
      tick();

      expect(spy).toHaveBeenCalledWith('n/a');
      expect(component.checkedData).toEqual([]);
      component.searchResults.forEach((item) => {
        expect(item.selected).toBeFalse();
      });
    }));
  });

  describe('updateCheckbox', () => {
    it('should emit selected options', fakeAsync(() => {
      component.checkedData = [...testItems];
      component.searchResults[2].selected = false;
      component.checkedData.pop();
      component.selectAllModel = false;

      const expectedValue = component.checkedData.map((value) => value.id);
      const spy = spyOn(component.checkboxesUpdated, 'emit');
      component.updateCheckbox();
      tick();
      expect(spy).toHaveBeenCalledWith(expectedValue);
    }));
  });
});
