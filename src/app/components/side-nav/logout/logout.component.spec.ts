import { Location } from '@angular/common';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MatDialogRef } from '@angular/material/dialog';
import { MsalService } from '@azure/msal-angular';
import type { WarningModalComponent } from '@shared/modal/shared/warning-modal/warning-modal.component';
import { BUTTON_CLICK } from '@shared/modal/shared/warning-modal/warning-modal.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { LogoutComponent } from './logout.component';
import { CONSTS } from './logout.constants';

import type { PublicClientApplication } from '@azure/msal-browser';

describe('LogoutComponent', () => {
  let component: LogoutComponent;
  let fixture: ComponentFixture<LogoutComponent>;
  let locationSpy: MockedObject<Location>;
  let authServiceSpy: MockedObject<MsalService>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let serviceProviderSpy: MockedObject<RuntimeServiceProvider>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
            logoutRedirect: vi.fn(),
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
    locationSpy = TestBed.inject(Location) as MockedObject<Location>;
    authServiceSpy = TestBed.inject(MsalService) as MockedObject<MsalService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    commonUtilSpy.openWarningModal.mockReturnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<WarningModalComponent, unknown>);
    authServiceSpy.instance = {
      getAllAccounts: vi.fn().mockReturnValue([]),
      getActiveAccount: vi.fn().mockReturnValue(null),
      enableAccountStorageEvents: vi.fn(),
      initialize: vi.fn().mockReturnValue(Promise.resolve()), // 👈 mock initialize
    } as unknown as PublicClientApplication;
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as MockedObject<RuntimeServiceProvider>;
    serviceProviderSpy.getService.mockReturnValue(of(authServiceSpy));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should redirect to previous url on modal being closed on a `No` click', () => {
      commonUtilSpy.openWarningModal.mockReturnValue({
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
      commonUtilSpy.openWarningModal.mockReturnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
      } as MatDialogRef<WarningModalComponent, unknown>);
      vi.spyOn(authServiceSpy.instance, 'getActiveAccount');
      component.ngOnInit();
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: CONSTS.HEADER,
        body: CONSTS.CONFIRMATION,
      });
      expect(authServiceSpy.logoutRedirect).toHaveBeenCalled();
    });
  });
});
