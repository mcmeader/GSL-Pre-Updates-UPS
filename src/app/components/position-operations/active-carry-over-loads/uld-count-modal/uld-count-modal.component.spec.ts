import type { ComponentFixture } from '@angular/core/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { MOCK_CARRY_OVER_LOADS } from '@shared/mock-api-return-values.constants';
import { CarryOverLoadsUtils } from '@utils/carry-over-loads/carry-over-loads.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { UldCountModalComponent } from './uld-count-modal.component';
import { MOCK_TABLE_CONSTS } from './uld-count-modal.constants';

describe('UldCountModalComponent', () => {
  let component: UldCountModalComponent;
  let fixture: ComponentFixture<UldCountModalComponent>;
  let dialogRefSpy: MockedObject<MatDialogRef<UldCountModalComponent>>;
  let carryOverLoadUtilsSpy: MockedObject<CarryOverLoadsUtils>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [
        UldCountModalComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: MOCK_TABLE_CONSTS,
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CarryOverLoadsUtils,
          useValue: jasmine.createSpyObj(CarryOverLoadsUtils, ['closeTheLoad']),
        },
        provideNativeDateAdapter(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UldCountModalComponent);
    component = fixture.componentInstance;
    component.tableData = MOCK_TABLE_CONSTS;
    dialogRefSpy = TestBed.inject(MatDialogRef) as MockedObject<
      MatDialogRef<UldCountModalComponent>
    >;
    carryOverLoadUtilsSpy = TestBed.inject(
      CarryOverLoadsUtils,
    ) as MockedObject<CarryOverLoadsUtils>;

    carryOverLoadUtilsSpy.closeTheLoad.mockReturnValue(
      of({
        code: 200,
        status: 'success',
        response: {
          carryOverLoads: MOCK_CARRY_OVER_LOADS,
        },
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should close modal', () => {
    component.onClose();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });

  describe('isAllSelected', () => {
    it.skip('should return true if num selected rows equals num of total rows', () => {
      component.tableData = MOCK_TABLE_CONSTS;
      component.selection.setSelection(...component.tableData);
      expect(component.isAllSelected()).toBe(true);
    });

    it('should return false if num selected rows does not equal num of total rows', fakeAsync(() => {
      component.selection.clear();
      component.childTable().dataSource.data = MOCK_TABLE_CONSTS;
      tick(0);
      expect(component.isAllSelected()).toBe(false);
    }));
  });

  describe('masterToggle', () => {
    it('should check all values if allSelected is true', () => {
      const clearSpy = vi.spyOn(component.selection, 'clear');
      const isAllSelectedSpy = vi
        .spyOn(component, 'isAllSelected')
        .mockReturnValue(true);
      component.masterToggle();
      expect(isAllSelectedSpy).toHaveBeenCalledTimes(1);
      expect(clearSpy).toHaveBeenCalledTimes(1);
      expect(component.selection.selected.length).toEqual(0);
    });

    it('should uncheck all values if allSelected is false', () => {
      component.childTable().dataSource.data = MOCK_TABLE_CONSTS;
      component.selection.clear();
      const isAllSelectedSpy = vi
        .spyOn(component, 'isAllSelected')
        .mockReturnValue(false);
      component.masterToggle();
      expect(isAllSelectedSpy).toHaveBeenCalledTimes(1);
      expect(component.selection.selected.length).toEqual(2);
    });
  });
  describe('submit', () => {
    it('should close the load when submit button is clicked', () => {
      component.submit();
      expect(carryOverLoadUtilsSpy.closeTheLoad).toHaveBeenCalled();
    });
  });
});
