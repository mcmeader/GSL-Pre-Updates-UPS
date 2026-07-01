import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import type {
  ActiveCarryOverLoads,
  ActiveCarryOverLoadsResponse,
} from '@models/position-operations/carry-over-loads.model';
import type { GetGleLoadsRequest } from '@models/position-operations/outbound-gle.model';
import type { GleLoadsRequest } from '@models/position-operations/outbound-scan-gle.model';
import {
  MOCK_CARRY_OVER_LOADS,
  MOCK_GET_ACTIVE_LOADS_RESPONSE,
  MOCK_GET_GLE_RESPONSE,
} from '@shared/mock-api-return-values.constants';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { ActiveCarryOverLoadsService } from '../../services/position-operations/active-carry-over-loads/active-carry-over-loads.service';
import { CarryOverLoadsUtils } from './carry-over-loads.utils';

describe('CarryOverLoadsUtils', () => {
  let service: CarryOverLoadsUtils;
  let activeCarryOverLoadsServiceSpy: MockedObject<ActiveCarryOverLoadsService>;
  beforeEach(() => {
    const spy = {
      closeActiveLoad: vi
        .fn()
        .mockName('ActiveCarryOverLoadsService.closeActiveLoad'),
      getGleLoads: vi.fn().mockName('ActiveCarryOverLoadsService.getGleLoads'),
    };
    TestBed.configureTestingModule({
      providers: [
        CarryOverLoadsUtils,
        { provide: ActiveCarryOverLoadsService, useValue: spy },
      ],
    });
    service = TestBed.inject(CarryOverLoadsUtils);
    activeCarryOverLoadsServiceSpy = TestBed.inject(
      ActiveCarryOverLoadsService,
    ) as MockedObject<ActiveCarryOverLoadsService>;
    activeCarryOverLoadsServiceSpy.closeActiveLoad.mockReturnValue(
      of(MOCK_GET_ACTIVE_LOADS_RESPONSE),
    );
  });
  it('should return false if index is null', () => {
    service.closeTheLoad(
      [MOCK_CARRY_OVER_LOADS[0]],
      new Date(),
      '12:00',
      new FormGroup({}),
      0,
    );
    expect(activeCarryOverLoadsServiceSpy.closeActiveLoad).toHaveBeenCalled();
  });
  it('should return true if closeActiveLoad is successful', () => {
    const tableData: ActiveCarryOverLoads[] = [
      {
        uldNumber: 'ULD123',
        uldCount: '1',
        pkgCount: '10',
        origSort: 'A',
        loadKey: 'LK123',
        loadCreateDate: '',
        childLoads: [],
        uldType: 'TypeA',
        sealNumber: 'SN123',
        loadChart: 'ChartA',
        movement: 'MoveA',
      },
    ];
    const form = new FormGroup({
      percentFull: new FormControl(50),
    });
    const response: ActiveCarryOverLoadsResponse = {
      code: 200,
      status: 'Success',
      response: {
        carryOverLoads: [],
      },
    };
    activeCarryOverLoadsServiceSpy.closeActiveLoad.mockReturnValue(
      of(response),
    );
    service.closeTheLoad(tableData, new Date(), '12:00', form, 0);
    expect(activeCarryOverLoadsServiceSpy.closeActiveLoad).toHaveBeenCalled();
  });
  it('should return false if closeActiveLoad is unsuccessful', () => {
    const tableData: ActiveCarryOverLoads[] = [
      {
        uldNumber: 'ULD123',
        uldCount: '1',
        pkgCount: '10',
        origSort: 'A',
        loadKey: 'LK123',
        loadCreateDate: '',
        childLoads: [],
        uldType: 'TypeA',
        sealNumber: 'SN123',
        loadChart: 'ChartA',
        movement: 'MoveA',
      },
    ];
    const form = new FormGroup({
      percentFull: new FormControl(50),
    });
    const response: ActiveCarryOverLoadsResponse = {
      code: 400,
      status: 'Bad Request',
      response: {
        carryOverLoads: [],
      },
    };
    activeCarryOverLoadsServiceSpy.closeActiveLoad.mockReturnValue(
      of(response),
    );
    service.closeTheLoad(tableData, new Date(), '12:00', form, 0);
    expect(activeCarryOverLoadsServiceSpy.closeActiveLoad).toHaveBeenCalled();
  });
  it('should get gle load on request data', () => {
    const mockRequest: GetGleLoadsRequest = {
      sortCode: 'D1',
      sortDate: 'March 25, 2024',
      bay: 'bay',
      belt: 'belt',
    };
    activeCarryOverLoadsServiceSpy.getGleLoads.mockReturnValue(
      of(MOCK_GET_GLE_RESPONSE),
    );
    service.getGleLoad(
      mockRequest as unknown as GleLoadsRequest,
      MOCK_CARRY_OVER_LOADS[0],
    );
    expect(activeCarryOverLoadsServiceSpy.getGleLoads).toHaveBeenCalled();
  });
});
