import { DatePipe } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Dictionary } from 'lodash';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { SaveScheduledPickupResponse } from 'src/app/core/models/operations/operations-pickup.model';
import { PickupAssignmentsService } from 'src/app/core/services/operations/pickup-assignments/pickup-assignments.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { AddPickupRequestComponent } from './add-pickup-request.component';
import { MOCK_ON_DEMAND_PICKUP_REQUEST_DATA } from './add-pickup-request.constants';

describe('AddPickupRequestComponent', () => {
  let component: AddPickupRequestComponent;
  let fixture: ComponentFixture<AddPickupRequestComponent>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let pickupSpy: jasmine.SpyObj<PickupAssignmentsService>;
  let datePipeSpy: jasmine.SpyObj<DatePipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddPickupRequestComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: DatePipe,
          useValue: jasmine.createSpyObj(DatePipe, ['transform']),
        },
        {
          provide: MAT_DIALOG_DATA,
          useValue: MOCK_ON_DEMAND_PICKUP_REQUEST_DATA,
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: PickupAssignmentsService,
          useValue: jasmine.createSpyObj(PickupAssignmentsService, [
            'saveScheduledPickup',
            'addOnDemandPickup',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddPickupRequestComponent);
    component = fixture.componentInstance;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    pickupSpy = TestBed.inject(
      PickupAssignmentsService,
    ) as jasmine.SpyObj<PickupAssignmentsService>;
    pickupSpy.saveScheduledPickup.and.returnValue(
      of({ code: 200 } as SaveScheduledPickupResponse),
    );
    pickupSpy.addOnDemandPickup.and.returnValue(
      of({ code: 200, status: 'success', message: 'Success' }),
    );

    datePipeSpy = TestBed.inject(DatePipe) as jasmine.SpyObj<DatePipe>;
    datePipeSpy.transform.and.returnValue('12/12/2023');
    component.currentUser = MOCK_USER;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('addOnDemandPickup', () => {
    it('should create addOndemand request when onDemand is true', () => {
      const event = {
        ondemandPickUp: 'true',
        startDate: '',
      };

      component.getSubmittedForm(event as Dictionary<string>);
      expect(pickupSpy.addOnDemandPickup).toHaveBeenCalled();
    });
  });

  describe('addScheduledPickup', () => {
    it('should create sceduled pickup request when onDemand is false', () => {
      const event = {
        ondemandPickUp: '',
        startDate: '',
      };
      component.getSubmittedForm(event);
      expect(pickupSpy.saveScheduledPickup).toHaveBeenCalled();
    });
  });
});
