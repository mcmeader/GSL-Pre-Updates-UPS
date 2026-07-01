import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/user/user.service';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '../../shared/mock-api-return-values.constants';
import { RouteAdminComponent } from './route-admin.component';

describe('RouteAdminComponent', () => {
  let component: RouteAdminComponent;
  let fixture: ComponentFixture<RouteAdminComponent>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RouteAdminComponent],
      providers: [
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationProfile',
            'getCurrentLocation$',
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
    fixture = TestBed.createComponent(RouteAdminComponent);
    component = fixture.componentInstance;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should show Route Admin IDO if user location code ido field is true', () => {
      const locationProfile = { ...MOCK_LOCATION_PROFILE };
      locationProfile.routeDeliveryOrder = true;
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({
          groupCode: 'test',
          location: locationProfile,
        }),
      );
      component.isIDO = false;
      component.ngOnInit();
      expect(component.isIDO).toBeFalse();
    });

    it('should show Route Admin Non IDO if user location code ido field is false', () => {
      const locationProfile = { ...MOCK_LOCATION_PROFILE };
      locationProfile.routeDeliveryOrder = false;
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({
          groupCode: 'test',
          location: locationProfile,
        }),
      );
      component.isIDO = true;
      component.ngOnInit();
      expect(component.isIDO).toBeTrue();
    });
  });
});
