import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { ShipperConfigPopupComponent } from './shipper-config-popup.component';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '../../shared/mock-api-return-values.constants';

describe('ShipperConfigPopupComponent', () => {
  let component: ShipperConfigPopupComponent;
  let fixture: ComponentFixture<ShipperConfigPopupComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let serviceProviderSpy: jasmine.SpyObj<RuntimeServiceProvider>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShipperConfigPopupComponent],
      imports: [MatDialogModule],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationProfile',
            'getLocationGroups',
            'updateLocationGroup',
            'deleteLocationGroup',
            'getAllTimezones',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as jasmine.SpyObj<RuntimeServiceProvider>;
    serviceProviderSpy.getService.and.returnValue(of(userServiceSpy));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getLocationProfile.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: MOCK_LOCATION_PROFILE,
      }),
    );
    locationServiceSpy.getAllTimezones.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: [],
      }),
    );
    fixture = TestBed.createComponent(ShipperConfigPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
