import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { ShipperConfigPopupComponent } from './shipper-config-popup.component';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '@shared/mock-api-return-values.constants';
import { of } from 'rxjs';

describe('ShipperConfigPopupComponent', () => {
  let component: ShipperConfigPopupComponent;
  let fixture: ComponentFixture<ShipperConfigPopupComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let locationServiceSpy: MockedObject<LocationService>;
  let serviceProviderSpy: MockedObject<RuntimeServiceProvider>;
  let userServiceSpy: MockedObject<UserService>;
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [MatDialogModule, ShipperConfigPopupComponent],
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
    userServiceSpy = TestBed.inject(UserService) as MockedObject<UserService>;

    userServiceSpy.getCurrentUser$.mockReturnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as MockedObject<RuntimeServiceProvider>;
    serviceProviderSpy.getService.mockReturnValue(of(userServiceSpy));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    locationServiceSpy.getLocationProfile.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: MOCK_LOCATION_PROFILE,
      }),
    );
    locationServiceSpy.getAllTimezones.mockReturnValue(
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
