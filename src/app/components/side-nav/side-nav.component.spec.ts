import type { ElementRef } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { CommonUtils } from '@utils/common/common.utils';
import { RolePermissionsUtils } from '@utils/permissions/screen-permissions/role-permissions.utils';
import type { UpsDrawer } from '@ux/components/dist/types/components/drawer/ups-drawer';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { MOCK_USER } from '../shared/mock-api-return-values.constants';
import { SideNavComponent } from './side-nav.component';

describe('SideNavComponent', () => {
  let component: SideNavComponent;
  let fixture: ComponentFixture<SideNavComponent>;
  let mockUserSpy: MockedObject<UserService>;
  let locationServiceSpy: MockedObject<LocationService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [SideNavComponent],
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
    mockUserSpy = TestBed.inject(UserService) as MockedObject<UserService>;
    mockUserSpy.getCurrentUser$.mockReturnValue(of(MOCK_USER));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    locationServiceSpy.getCurrentLocation$.mockReturnValue(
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
      const valueSpy = vi.spyOn(
        component.drawer().nativeElement,
        'closeDrawer',
      );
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
