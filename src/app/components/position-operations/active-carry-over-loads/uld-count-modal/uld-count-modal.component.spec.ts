import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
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
import { CarryOverLoadsUtils } from 'src/app/core/utils/carry-over-loads/carry-over-loads.utils';
import { UldCountModalComponent } from './uld-count-modal.component';
import { MOCK_TABLE_CONSTS } from './uld-count-modal.constants';
import { of } from 'rxjs';
import { MOCK_CARRY_OVER_LOADS } from 'src/app/components/shared/mock-api-return-values.constants';

describe('UldCountModalComponent', () => {
  let component: UldCountModalComponent;
  let fixture: ComponentFixture<UldCountModalComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<UldCountModalComponent>>;
  let carryOverLoadUtilsSpy: jasmine.SpyObj<CarryOverLoadsUtils>;

  beforeEach(async () => {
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
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<UldCountModalComponent>
    >;
    carryOverLoadUtilsSpy = TestBed.inject(
      CarryOverLoadsUtils,
    ) as jasmine.SpyObj<CarryOverLoadsUtils>;

    carryOverLoadUtilsSpy.closeTheLoad.and.returnValue(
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
    xit('should return true if num selected rows equals num of total rows', () => {
      component.tableData = MOCK_TABLE_CONSTS;
      component.selection.setSelection(...component.tableData);
      expect(component.isAllSelected()).toBeTrue();
    });

    it('should return false if num selected rows does not equal num of total rows', fakeAsync(() => {
      component.selection.clear();
      component.childTable.dataSource.data = MOCK_TABLE_CONSTS;
      tick(0);
      expect(component.isAllSelected()).toBeFalse();
    }));
  });

  describe('masterToggle', () => {
    it('should check all values if allSelected is true', () => {
      const clearSpy = spyOn(component.selection, 'clear');
      const isAllSelectedSpy = spyOn(
        component,
        'isAllSelected',
      ).and.returnValue(true);
      component.masterToggle();
      expect(isAllSelectedSpy).toHaveBeenCalledTimes(1);
      expect(clearSpy).toHaveBeenCalledTimes(1);
      expect(component.selection.selected.length).toEqual(0);
    });

    it('should uncheck all values if allSelected is false', () => {
      component.childTable.dataSource.data = MOCK_TABLE_CONSTS;
      component.selection.clear();
      const isAllSelectedSpy = spyOn(
        component,
        'isAllSelected',
      ).and.returnValue(false);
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
