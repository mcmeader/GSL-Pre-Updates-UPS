import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { DepartService } from '@services/operations/depart/depart.service';
import {
  arriveManualLoad,
  mockDepartLoad,
  mockOperations,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { DepartComponent } from './depart.component';

describe('DepartComponent', () => {
  let component: DepartComponent;
  let fixture: ComponentFixture<DepartComponent>;
  let departService: MockedObject<DepartService>;
  let commonUtilSpy: MockedObject<CommonUtils>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [DepartComponent],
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
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    departService = TestBed.inject(
      DepartService,
    ) as MockedObject<DepartService>;

    departService.getDepartLoads.mockReturnValue(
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
      departService.getDepartLoads.mockReturnValue(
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
      departService.departManualLoads.mockReturnValue(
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
      departService.departLoads.mockReturnValue(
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
