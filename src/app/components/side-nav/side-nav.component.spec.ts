import { ElementRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpsDrawer } from '@ux/components/dist/types/components/drawer/ups-drawer';
import { of } from 'rxjs';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RolePermissionsUtils } from 'src/app/core/utils/permissions/screen-permissions/role-permissions.utils';
import { MOCK_USER } from '../shared/mock-api-return-values.constants';
import { SideNavComponent } from './side-nav.component';

describe('SideNavComponent', () => {
  let component: SideNavComponent;
  let fixture: ComponentFixture<SideNavComponent>;
  let mockUserSpy: jasmine.SpyObj<UserService>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SideNavComponent],
      providers: [
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
          ]),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },

        {
          provide: RolePermissionsUtils,
          useValue: jasmine.createSpyObj(RolePermissionsUtils, ['showScreen']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SideNavComponent);
    component = fixture.componentInstance;
    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({ groupCode: '' }),
    );
    fixture.detectChanges();
    component.drawer = {
      nativeElement: {
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        toggle: () => {},
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        openDrawer: () => {},
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        closeDrawer: () => {},
      },
    } as unknown as ElementRef<UpsDrawer>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngAfterViewInit', () => {
    it('should close drawer', () => {
      const valueSpy = spyOn(component.drawer.nativeElement, 'closeDrawer');
      component.ngAfterViewInit();
      expect(valueSpy).toHaveBeenCalled();
    });
  });

  describe('toggleDrawer', () => {
    it('', () => {
      expect(true).toBeTruthy();
    });
  });
});
