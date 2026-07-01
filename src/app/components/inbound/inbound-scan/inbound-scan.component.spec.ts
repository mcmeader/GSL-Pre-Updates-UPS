import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import type { TableColumn } from '@common-models/table-column.model';
import { InboundScanService } from '@services/inbound/inbound/inbound-scan.service';
import { MOCK_INBOUND_SCAN_RESPONSE } from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { InboundScanComponent } from './inbound-scan.component';
import type { InboundScan } from './inbound-scan.constants';
import { ColumnIds, MOCK_TABLE_CONSTS } from './inbound-scan.constants';

describe('InboundScanComponent', () => {
  let component: InboundScanComponent;
  let fixture: ComponentFixture<InboundScanComponent>;
  let inboundScanService: MockedObject<InboundScanService>;
  let commonUtilSpy: MockedObject<CommonUtils>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [
        InboundScanComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: InboundScanService,
          useValue: jasmine.createSpyObj(InboundScanService, [
            'addInboundScan',
          ]),
        },
        provideNativeDateAdapter(),
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(InboundScanComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    inboundScanService = TestBed.inject(
      InboundScanService,
    ) as MockedObject<InboundScanService>;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('search', () => {
    it('should search for given string', () => {
      // component.childTable = { dataSource: { data: MOCK_TABLE_CONSTS } };
      fixture.detectChanges();

      vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();

      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change', () => {
      // component.childTable = { dataSource: { data: MOCK_TABLE_CONSTS } };
      fixture.detectChanges();
      const field: TableColumn = {
        itemId: ColumnIds.SORT_CODE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('addInboundScan', () => {
    const inboundScanRequest = [
      {
        trackingNumber: '1Z9372547252222222',
        sortDate: 'March 25, 2024',
        sortCode: 'D1',
      },
    ] as InboundScan[];
    it('should add enhanced InboundScan', () => {
      // component.childTable = { dataSource: { data: MOCK_TABLE_CONSTS } };
      fixture.detectChanges();
      inboundScanService.addInboundScan.mockReturnValue(
        of(MOCK_INBOUND_SCAN_RESPONSE),
      );
      component.addInboundScan(inboundScanRequest);

      expect(component.tableData()).toEqual(MOCK_TABLE_CONSTS);
    });
  });
});
