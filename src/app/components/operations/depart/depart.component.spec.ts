import { ComponentFixture, TestBed } from '@angular/core/testing';

import { of } from 'rxjs';
import { DepartService } from 'src/app/core/services/operations/depart/depart.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  arriveManualLoad,
  mockDepartLoad,
  mockOperations,
} from '../../shared/mock-api-return-values.constants';
import { DepartComponent } from './depart.component';

describe('DepartComponent', () => {
  let component: DepartComponent;
  let fixture: ComponentFixture<DepartComponent>;
  let departService: jasmine.SpyObj<DepartService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DepartComponent],
      providers: [
        {
          provide: DepartService,
          useValue: jasmine.createSpyObj(DepartService, [
            'getDepartLoads',
            'departManualLoads',
            'departLoads',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'getDateStringFromFormattedDate',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(DepartComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    departService = TestBed.inject(
      DepartService,
    ) as jasmine.SpyObj<DepartService>;

    departService.getDepartLoads.and.returnValue(
      of({
        response: {
          departLoads: [],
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
  it('should init depart load', () => {
    component.ngOnInit();
    expect(component.dataSource.data).toEqual([]);
  });
  describe('getDepartLoads', () => {
    it('should get DepartLoads ', () => {
      const mockDepartLoads = [
        { ...mockDepartLoad, departDate: '', date: '', loadCreateDate: '' },
      ];
      departService.getDepartLoads.and.returnValue(
        of({
          response: {
            departLoads: mockDepartLoads,
          },
          message: 'ok',
          code: 200,
        }),
      );
      component.getDepartLoads();
      expect(component.dataSource.data).toEqual(mockDepartLoads);
    });
  });
  describe('addDepartManualLoad', () => {
    it('should get DepartLoads ', () => {
      const departManualLoad = {
        ...arriveManualLoad,
        time: '2024-10-18',
      };
      departService.departManualLoads.and.returnValue(
        of({
          message: 'ok',
          code: 200,
          status: 'success',
          deviceStatus: 'success',
        }),
      );
      component.addDepartManualLoad(departManualLoad);
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_SUCCESS,
      );
    });
  });

  describe('departLoad', () => {
    it('should depart Load ', () => {
      const departManualLoad = {
        ...mockOperations[0],
        departDate: '2024-11-04',
        departTime: '',
        theList: '',
        localTime: '',
      };
      departService.departLoads.and.returnValue(
        of({
          status: 'ok',
          code: 200,
          message: 'success',
        }),
      );
      component.departLoad(departManualLoad);
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_SUCCESS,
      );
    });
  });
});
