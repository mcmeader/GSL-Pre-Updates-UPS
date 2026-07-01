import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RolePermissionsUtils } from 'src/app/core/utils/role-permissions/role-permissions.utils';
import { SideNavComponent } from './side-nav.component';

xdescribe('SideNavComponent', () => {
  let component: SideNavComponent;
  let fixture: ComponentFixture<SideNavComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SideNavComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['updateBanner']),
        },
        {
          provide: RolePermissionsUtils,
          useValue: jasmine.createSpyObj(RolePermissionsUtils, ['showScreen']),
        },
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, ['events', 'navigate']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SideNavComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    component.drawer = {
      nativeElement: {
        toggle: jasmine.createSpy('toggle'),
        closeDrawer: jasmine.createSpy('closeDrawer'),
      },
    } as any;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call initSideNav() when LOGIN_SUCCESS is emitted', () => {
      spyOn(component as any, 'initSideNav');
      fixture.detectChanges();
      expect((component as any).initSideNav).toHaveBeenCalled();
    });
  });

  describe('ngViewAfterInit', () => {
    it('should set autoCloseOnMobile to false and call toggleDrawer()', () => {
      spyOn(component, 'toggleDrawer');
      fixture.detectChanges();

      component.ngAfterViewInit();

      expect(component.drawer?.nativeElement.autoCloseOnMobile).toBeFalse();
      expect(component.toggleDrawer).toHaveBeenCalled();
    });
  });

  describe('onResize', () => {
    it('should call updateBanner(false) on window resize', () => {
      component.onResize();
      expect(commonUtilSpy.updateBanner).toHaveBeenCalledWith(false);
    });
  });
});
