import { Location } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { MsalService } from '@azure/msal-angular';
import { of } from 'rxjs';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { WarningModalComponent } from '../../shared/modal/warning-modal/warning-modal.component';
import { BUTTON_CLICK } from '../../shared/modal/warning-modal/warning-modal.constants';
import { LogoutComponent } from './logout.component';
import { CONSTS } from './logout.constants';

import { PublicClientApplication } from '@azure/msal-browser';

describe('LogoutComponent', () => {
  let component: LogoutComponent;
  let fixture: ComponentFixture<LogoutComponent>;
  let locationSpy: jasmine.SpyObj<Location>;
  let authServiceSpy: jasmine.SpyObj<MsalService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let serviceProviderSpy: jasmine.SpyObj<RuntimeServiceProvider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogoutComponent],
      providers: [
        {
          provide: MsalService,
          useValue: jasmine.createSpyObj(MsalService, ['logoutRedirect']),
        },
        {
          provide: Location,
          useValue: jasmine.createSpyObj(Location, ['back']),
        },
        {
          provide: MsalService,
          useValue: {
            instance: {
              getAllAccounts: () => [],
              getActiveAccount: () => [],
              // eslint-disable-next-line @typescript-eslint/no-empty-function
              enableAccountStorageEvents: () => {},
            },
            logoutRedirect: jasmine.createSpy(),
          },
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openWarningModal']),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LogoutComponent);
    component = fixture.componentInstance;
    locationSpy = TestBed.inject(Location) as jasmine.SpyObj<Location>;
    authServiceSpy = TestBed.inject(MsalService) as jasmine.SpyObj<MsalService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<WarningModalComponent, unknown>);
    authServiceSpy.instance = {
      getAllAccounts: jasmine.createSpy().and.returnValue([]),
      getActiveAccount: jasmine.createSpy().and.returnValue(null),
      enableAccountStorageEvents: jasmine.createSpy(),
      initialize: jasmine.createSpy().and.returnValue(Promise.resolve()), // 👈 mock initialize
    } as unknown as PublicClientApplication;
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as jasmine.SpyObj<RuntimeServiceProvider>;
    serviceProviderSpy.getService.and.returnValue(of(authServiceSpy));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should redirect to previous url on modal being closed on a `No` click', () => {
      commonUtilSpy.openWarningModal.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
      } as MatDialogRef<WarningModalComponent, unknown>);
      component.ngOnInit();
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: CONSTS.HEADER,
        body: CONSTS.CONFIRMATION,
      });
      expect(locationSpy.back).toHaveBeenCalled();
    });

    it('should logout when clicking `Yes` on logout modal', () => {
      commonUtilSpy.openWarningModal.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
      } as MatDialogRef<WarningModalComponent, unknown>);
      spyOn(authServiceSpy.instance, 'getActiveAccount');
      component.ngOnInit();
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: CONSTS.HEADER,
        body: CONSTS.CONFIRMATION,
      });
      expect(authServiceSpy.logoutRedirect).toHaveBeenCalled();
    });
  });
});
