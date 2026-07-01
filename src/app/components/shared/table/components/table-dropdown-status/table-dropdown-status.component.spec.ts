import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BehaviorSubject } from 'rxjs';
import { STOP_TYPES } from 'src/app/components/operations/pickup-assignment/pickup/pickup.constants';
import { STATUS_OPTIONS } from '../../../shared-constants';
import { TableDropdownStatusComponent } from './table-dropdown-status.component';
import {
  IDO_ICONS,
  IDO_ICONS_WITH_WARNING,
} from './table-dropdown-status.constants';

describe('TableDropdownStatusComponent', () => {
  let component: TableDropdownStatusComponent;
  let fixture: ComponentFixture<TableDropdownStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableDropdownStatusComponent],
      imports: [MatTooltipModule],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableDropdownStatusComponent);
    component = fixture.componentInstance;
    component.header = '';
    component.data = {
      itemId: '',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.resetData = new BehaviorSubject(false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should properly set icons if warning symbol is true', () => {
      component.hasWarningSymbol = true;
      component.ngOnInit();
      expect(component.statusOptions).toEqual(IDO_ICONS_WITH_WARNING);
    });

    it('should properly set icons if warning symbol is false', () => {
      component.hasWarningSymbol = false;
      component.ngOnInit();
      expect(component.statusOptions).toEqual(IDO_ICONS);
    });

    it('should reset values when resetData input is triggered', () => {
      component.displayedData = '';
      component.allOptionsSelected = false;
      component.ngOnInit();
      component.statusOptions.forEach((value) => {
        value.selected = false;
      });

      component.resetData.next(true);

      expect(component.allOptionsSelected).toBeTrue();
      expect(component.displayedData).toEqual(STATUS_OPTIONS.ALL_SELECTED);
      component.statusOptions.forEach((value) => {
        expect(value.selected).toBeTrue();
      });
    });
  });

  describe('onAllSelect', () => {
    it('should emit empty string on all select when all checked', fakeAsync(() => {
      const spy = spyOn(component.emitStatusChange, 'emit');
      component.statusOptions.forEach((item) => {
        item.selected = false;
      });
      component.allOptionsSelected = true;

      component.onAllSelect();
      tick();

      expect(spy).toHaveBeenCalledWith('');
      expect(component.checkedData).toEqual(IDO_ICONS);
      component.statusOptions.forEach((item) => {
        expect(item.selected).toBeTrue();
      });
    }));

    it('should emit n/a on all select when all checked', fakeAsync(() => {
      const spy = spyOn(component.emitStatusChange, 'emit');
      component.statusOptions.forEach((item) => {
        item.selected = true;
      });
      component.allOptionsSelected = false;

      component.onAllSelect();
      tick();

      expect(spy).toHaveBeenCalledWith('n/a');
      expect(component.checkedData).toEqual([]);
      component.statusOptions.forEach((item) => {
        expect(item.selected).toBeFalse();
      });
    }));

    it('should emit empty string on all select when all checked', fakeAsync(() => {
      component.operationsIcons = true;
      const spy = spyOn(component.emitStatusChange, 'emit');
      component.stopTypeOptions.forEach((item) => {
        item.selected = false;
      });
      component.allOptionsSelected = true;

      component.onAllSelect();
      tick();

      expect(spy).toHaveBeenCalledWith('');
      expect(component.checkedData).toEqual(STOP_TYPES);
      component.stopTypeOptions.forEach((item) => {
        expect(item.selected).toBeTrue();
      });
    }));
  });

  describe('statusChange', () => {
    it('should emit selected options if hasWarningSymbol', fakeAsync(() => {
      component.statusOptions = IDO_ICONS_WITH_WARNING;
      component.statusOptions[2].selected = false;
      component.checkedData = IDO_ICONS_WITH_WARNING;
      component.checkedData.pop();
      component.hasWarningSymbol = true;
      component.allOptionsSelected = false;

      const spy = spyOn(component.emitStatusChange, 'emit');
      fixture.detectChanges();
      component.statusChange();
      tick();
      expect(spy).toHaveBeenCalled();
    }));

    it('should emit true if selected option is ACTIVE and hasWarningSymbol is false', fakeAsync(() => {
      component.statusOptions[1].selected = false;
      component.checkedData = [IDO_ICONS[0]];
      component.hasWarningSymbol = false;
      component.allOptionsSelected = false;

      const spy = spyOn(component.emitStatusChange, 'emit');

      fixture.detectChanges();
      component.statusChange();
      tick();
      expect(spy).toHaveBeenCalledWith(true);
    }));

    it('should emit false if selected option is INACTIVE and hasWarningSymbol is false', fakeAsync(() => {
      component.statusOptions[0].selected = false;
      component.checkedData = [IDO_ICONS[1]];
      component.hasWarningSymbol = false;
      component.allOptionsSelected = false;

      const spy = spyOn(component.emitStatusChange, 'emit');
      fixture.detectChanges();
      component.statusChange();
      tick();
      expect(spy).toHaveBeenCalledWith(false);
    }));

    it('should emit true when operation icons status changes to onDemand', fakeAsync(() => {
      component.operationsIcons = true;
      component.stopTypeOptions[1].selected = false;
      component.checkedData = [STOP_TYPES[0]];
      component.allOptionsSelected = false;

      const spy = spyOn(component.emitStatusChange, 'emit');

      fixture.detectChanges();
      component.statusChange();
      tick();
      expect(spy).toHaveBeenCalledWith(['OnDemand']);
    }));

    it('should emit true when operation icons status changes to Scheduled', fakeAsync(() => {
      component.operationsIcons = true;
      component.stopTypeOptions[0].selected = false;
      component.stopTypeOptions[1].selected = true;

      component.checkedData = [STOP_TYPES[1]];
      component.allOptionsSelected = false;

      const spy = spyOn(component.emitStatusChange, 'emit');

      fixture.detectChanges();
      component.statusChange();
      tick();
      expect(spy).toHaveBeenCalledWith(['Scheduled']);
    }));

    it('should emit true when operation icons status changes to n/a', fakeAsync(() => {
      component.operationsIcons = true;
      component.stopTypeOptions[0].selected = false;
      component.stopTypeOptions[1].selected = false;

      component.allOptionsSelected = false;

      const spy = spyOn(component.emitStatusChange, 'emit');

      fixture.detectChanges();
      component.statusChange();
      tick();
      expect(spy).toHaveBeenCalledWith('n/a');
    }));
  });
});
