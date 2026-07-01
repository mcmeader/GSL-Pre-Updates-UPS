import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MatSort } from '@angular/material/sort';
import { ArriveService } from '@services/operations/arrive/arrive.service';
import {
  arriveManualLoad,
  mockOperations,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ArriveComponent } from './arrive.component';

describe('ArriveComponent', () => {
  let component: ArriveComponent;
  let fixture: ComponentFixture<ArriveComponent>;
  let arriveService: MockedObject<ArriveService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [MatSort, ArriveComponent],
      providers: [
        {
          provide: ArriveService,
          useValue: jasmine.createSpyObj(ArriveService, [
            'getArriveLoads',
            'arriveManualLoads',
            'arriveLoads',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'getDateStringFromFormattedDate',
            'updateBannerType',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(ArriveComponent);
    component = fixture.componentInstance;
    arriveService = TestBed.inject(
      ArriveService,
    ) as MockedObject<ArriveService>;
    arriveService.getArriveLoads.mockReturnValue(
      of({
        response: {
          arriveLoads: [],
        },
        message: 'ok',
        code: 200,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init arrive load', () => {
    component.ngOnInit();
    expect(component.dataSource.data).toEqual([]);
  });

  describe('getArriveLoads', () => {
    it('should get ArriveLoads ', () => {
      const mockArriveLoad = [
        { ...mockOperations[0], arriveDate: '', date: '', loadCreateDate: '' },
      ];

      arriveService.getArriveLoads.mockReturnValue(
        of({
          response: {
            arriveLoads: mockArriveLoad,
          },
          message: 'ok',
          code: 200,
        }),
      );
      component.getArriveLoads();
      expect(component.dataSource.data).toEqual(mockArriveLoad);
    });
  });
  describe('addArriveLoad', () => {
    it('should add ArriveLoad ', () => {
      arriveService.arriveManualLoads.mockReturnValue(
        of({
          message: 'ok',
          code: 200,
          status: 'success',
          deviceStatus: 'success',
        }),
      );
      component.addArriveLoad(arriveManualLoad);
      expect(component.dataSource.data).toEqual([]);
    });
  });

  describe('arriveLoads', () => {
    it('should arrive Loads ', () => {
      const arriveLoad = {
        ...mockOperations[0],
        sortDate: '',
        arrivalTime: '',
        thelist: '',
      };
      arriveService.arriveLoads.mockReturnValue(
        of({
          message: 'ok',
          code: 200,
        }),
      );
      component.arriveLoad(arriveLoad);
      expect(component.dataSource.data).toEqual([]);
    });
  });
});
