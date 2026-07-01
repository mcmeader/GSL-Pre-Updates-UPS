import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';

import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { PickupAssignmentsService } from 'src/app/core/services/operations/pickup-assignments/pickup-assignments.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { OperationsUtils } from 'src/app/core/utils/operations/operations.utils';
import { ServiceSupportUtils } from 'src/app/core/utils/service-support/service-support.utils';
import { ScheduledPickupComponent } from './scheduled-pickup.component';
import { PICKUPS } from './scheduled-pickup.constants';
import { ScheduledPickupForm } from './scheduled-pickup.model';

xdescribe('ScheduledPickupComponent', () => {
  let component: ScheduledPickupComponent;
  let fixture: ComponentFixture<ScheduledPickupComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<ScheduledPickupComponent>>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;
  let mockPickupAssignments: jasmine.SpyObj<PickupAssignmentsService>;
  let mockServiceSupportUtils: jasmine.SpyObj<ServiceSupportUtils>;
  let mockOpsUtils: jasmine.SpyObj<OperationsUtils>;
  let mockUserSpy: jasmine.SpyObj<UserService>;
  let mockLocSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ScheduledPickupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: { data: { response: { schedulePickup: {} } }, routes: [] },
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentLocation$']),
        },
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: CommonUtils, useValue: mockCommonUtils },
        { provide: ServiceSupportUtils, useValue: mockServiceSupportUtils },
        {
          provide: OperationsUtils,
          useValue: jasmine.createSpyObj(OperationsUtils, ['getUniqueValues']),
        },
        { provide: PickupAssignmentsService, useValue: mockPickupAssignments },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockCommonUtils = jasmine.createSpyObj('CommonUtils', [
      'isStateProvinceOptional',
      'openExitModal',
    ]);
    mockPickupAssignments = jasmine.createSpyObj('PickupAssignmentsService', [
      'validateAddress',
    ]);
    mockServiceSupportUtils = jasmine.createSpyObj('ServiceSupportUtils', [
      'getMonthFirstFormattedDate',
    ]);

    fixture = TestBed.createComponent(ScheduledPickupComponent);
    component = fixture.componentInstance;

    mockOpsUtils = TestBed.inject(
      OperationsUtils,
    ) as jasmine.SpyObj<OperationsUtils>;
    mockOpsUtils.getUniqueValues.and.callThrough();

    // Default data setup
    component.data = {
      data: { response: { schedulePickup: { customerInfo: {} } } },
      routes: [],
      orderNumber: 'ORD123',
      id: 1,
      status: 'ACTIVE',
      IDOsuggestion: 'N',
      packageType: 'BOX',
      countryCode: 'CA',
      isIdoEnabled: true,
    } as any;

    component.currentUser = {
      loginId: 'user1',
      locationGroup: 'GRP',
      location: 'LOC',
    } as any;
    component.scheduledPickupData = { customerInfo: {} } as any;

    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    mockLocSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    fixture.detectChanges();
  });

  describe('initializeForm', () => {
    it('should use provided form if data.form exists', () => {
      component.initializeForm();
      expect(component.scheduledPickupForm).toBe(
        new FormGroup({} as ScheduledPickupForm),
      );
    });
  });

  describe('dataChanged', () => {
    it('should mark form as dirty when dataChanged is called', () => {
      component.initializeForm();
      component.dataChanged();
      expect(component.scheduledPickupForm.dirty).toBeTrue();
    });
  });

  describe('daysAssignedUpdated', () => {
    it('should update daysAssigned and mark form dirty', () => {
      component.initializeForm();
      component.daysAssignedUpdated('FRIDAY' as any);
      expect(
        component.scheduledPickupForm.get(PICKUPS.DAYS_ASSIGNED)?.value,
      ).toBe('FRIDAY');
      expect(component.scheduledPickupForm.dirty).toBeTrue();
    });
  });
});
