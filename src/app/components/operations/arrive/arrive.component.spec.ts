import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MatSort } from '@angular/material/sort';
import { of } from 'rxjs';
import { ArriveService } from 'src/app/core/services/operations/arrive/arrive.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  arriveManualLoad,
  mockOperations,
} from '../../shared/mock-api-return-values.constants';
import { ArriveComponent } from './arrive.component';

describe('ArriveComponent', () => {
  let component: ArriveComponent;
  let fixture: ComponentFixture<ArriveComponent>;
  let arriveService: jasmine.SpyObj<ArriveService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArriveComponent],
      imports: [MatSort],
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
    ) as jasmine.SpyObj<ArriveService>;
    arriveService.getArriveLoads.and.returnValue(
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

      arriveService.getArriveLoads.and.returnValue(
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
      arriveService.arriveManualLoads.and.returnValue(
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
      arriveService.arriveLoads.and.returnValue(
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
