import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReprocessCvisComponent } from './reprocess-cvis.component';
import { ColumnIds } from './reprocess-cvis.constants';
import { MockFormInputFieldComponent } from '../../shared/form/components/form-input-field/form-input-field.component.spec';

describe('ReprocessCvisComponent', () => {
  let component: ReprocessCvisComponent;
  let fixture: ComponentFixture<ReprocessCvisComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReprocessCvisComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
        ReactiveFormsModule,
        FormsModule,
        MockFormInputFieldComponent,
      ],
      providers: [FormBuilder, provideNativeDateAdapter()],
    }).compileComponents();

    fixture = TestBed.createComponent(ReprocessCvisComponent);
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('search', () => {
    it('should search for given string', () => {
      spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change', () => {
      const field: TableColumn = {
        itemId: ColumnIds.ULD_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change', () => {
      const field: TableColumn = {
        itemId: ColumnIds.ORIGIN_SORT,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('getSort', () => {
    it('should get appropriate sort from SUNRISE accronym', () => {
      const sortType = 'Sunrise - S';
      const result = component.getSort(sortType);
      expect(result).toBe('S');
    });
    it('should get appropriate sort from MORNING accronym', () => {
      const sortType = 'Morning - M';
      const result = component.getSort(sortType);
      expect(result).toBe('M');
    });
    it('should get appropriate sort from DAY accronym', () => {
      const sortType = 'Day - D';
      const result = component.getSort(sortType);
      expect(result).toBe('D');
    });
    it('should get appropriate sort from TWILIGHT accronym', () => {
      const sortType = 'Twilight - T';
      const result = component.getSort(sortType);
      expect(result).toBe('T');
    });
    it('should get appropriate sort from NIGHT accronym', () => {
      const sortType = 'Night - N';
      const result = component.getSort(sortType);
      expect(result).toBe('N');
    });
    it('should get appropriate sort from PRELOAD accronym', () => {
      const sortType = 'Preload - P';
      const result = component.getSort(sortType);
      expect(result).toBe('P');
    });
    it('should get appropriate sort from SUNRISE accronym', () => {
      const sortType = 'Local - L';
      const result = component.getSort(sortType);
      expect(result).toBe('L');
    });
    it('should get appropriate sort from Afternoon accronym', () => {
      const sortType = 'Afternoon - A';
      const result = component.getSort(sortType);
      expect(result).toBe('A');
    });
    it('should get nothing if not an existing sort ', () => {
      const sortType = '1232432';
      const result = component.getSort(sortType);
      expect(result).toBe('');
    });
  });
  describe('submit', () => {
    it('should remove selected record from table', () => {
      const reset = spyOn(component.reprocessCVIS, 'reset');
      component.submit();
      expect(reset).toHaveBeenCalled();
    });
  });
});
