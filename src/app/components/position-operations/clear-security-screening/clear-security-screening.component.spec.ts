import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import type { TableColumn } from '@common-models/table-column.model';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { NewSecurityScreeningModalComponent } from 'src/app/components/position-operations/clear-security-screening/new-security-screening-modal/new-security-screening-modal.component';
import type { MockedObject } from 'vitest';
import { ClearSecurityScreeningTableComponent } from './clear-security-screening-table.component';
import {
  ColumnIds,
  EXCEL_FILE_NAME,
} from './clear-security-screening.constant';

describe('ClearSecurityScreeningTableComponent', () => {
  let component: ClearSecurityScreeningTableComponent;
  let fixture: ComponentFixture<ClearSecurityScreeningTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let matDialogSpy: MockedObject<MatDialog>;
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [ClearSecurityScreeningTableComponent],
      providers: [
        {
          provides: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'clearAllFilters',
            'exportExcel',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(ClearSecurityScreeningTableComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      const spy = vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(spy).toHaveBeenCalledWith(
        [component.trackingNumberData, component.screenerIdData],
        component.dataSource,
        [
          component.screeningTypeData,
          component.screeningMethodData,
          component.secondaryScreeningData,
        ],
      );
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.trackingNumberData.formControl.value).toBe('');
      expect(component.screenerIdData.formControl.value).toBe('');
      expect(component.screeningTypeData.formControl.value).toBe('');
      expect(component.screeningMethodData.formControl.value).toBe('');
      expect(component.secondaryScreeningData.formControl.value).toBe('');
    });
  });
  describe('exportExcel', () => {
    it('should open excel sheet', () => {
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('clear-security-screening');
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change and set SCREENING_TYPE formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.SCREENING_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set SCREENING_METHOD formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.SCREENING_METHOD,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set SECONDARY_SCREENING formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.SECONDARY_SCREENING,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('newSecurityScreen', () => {
    it('should open confirmation dialog', () => {
      matDialogSpy.open.mockReturnValue({
        afterClosed: () => of({ newSecuirtyScreen: {} }),
      } as MatDialogRef<typeof component>);
      component.newSecurityScreen();
      expect(matDialogSpy.open).toHaveBeenCalledWith(
        NewSecurityScreeningModalComponent,
        {
          width: '34.25rem',
          disableClose: true,
          autoFocus: false,
          data: null,
        },
      );
    });
  });
});
