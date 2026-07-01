import { Location } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { MsalService } from '@azure/msal-angular';
import { of } from 'rxjs';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '../../shared/modal/warning-modal/warning-modal.component';
import { LogoutComponent } from './logout.component';

describe('LogoutComponent', () => {
  let component: LogoutComponent;
  let fixture: ComponentFixture<LogoutComponent>;
  let msalServiceSpy: jasmine.SpyObj<MsalService>;
  let locationSpy: jasmine.SpyObj<Location>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    msalServiceSpy = jasmine.createSpyObj('MsalService', ['instance']);
    (msalServiceSpy.instance as any) = {
      initialize: jasmine
        .createSpy('initialize')
        .and.returnValue(Promise.resolve()),
      getActiveAccount: jasmine
        .createSpy('getActiveAccount')
        .and.returnValue({ username: 'test' }),
      getAllAccounts: jasmine
        .createSpy('getAllAccounts')
        .and.returnValue([{ username: 'test' }]),
      logoutRedirect: jasmine.createSpy('logoutRedirect'),
      clearCache: jasmine
        .createSpy('clearCache')
        .and.returnValue(Promise.resolve()),
    };

    locationSpy = jasmine.createSpyObj('Location', ['back']);
    commonUtilsSpy = jasmine.createSpyObj('CommonUtils', ['openWarningModal']);

    // Configure TestBed with ONLY the component under test.
    const tb = TestBed.configureTestingModule({
      imports: [LogoutComponent],
      providers: [
        { provide: MsalService, useValue: msalServiceSpy },
        { provide: Location, useValue: locationSpy },
        { provide: CommonUtils, useValue: commonUtilsSpy },
      ],
      // NO_ERRORS_SCHEMA is optional once we remove imports below.
    });

    // This avoids pulling in AuthenticationModule -> MsalRedirectComponent chain.
    tb.overrideComponent(LogoutComponent, {
      set: { imports: [] },
    });

    await tb.compileComponents();

    fixture = TestBed.createComponent(LogoutComponent);
    component = fixture.componentInstance;
  });

  it('should call openWarningModal on ngOnInit', () => {
    commonUtilsSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as Partial<MatDialogRef<WarningModalComponent, any>> as MatDialogRef<
      WarningModalComponent,
      any
    >);

    component.ngOnInit();

    expect(commonUtilsSpy.openWarningModal).toHaveBeenCalled();
  });

  it('should handle ACCEPT click and call MSAL logout', (done) => {
    commonUtilsSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as Partial<MatDialogRef<WarningModalComponent, any>> as MatDialogRef<
      WarningModalComponent,
      any
    >);

    component.ngOnInit();

    setTimeout(() => {
      expect(msalServiceSpy.instance.logoutRedirect).toHaveBeenCalled();
      expect(msalServiceSpy.instance.clearCache).toHaveBeenCalled();
      done();
    }, 0);
  });

  it('should handle REJECT click and call Location.back', () => {
    commonUtilsSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
    } as Partial<MatDialogRef<WarningModalComponent, any>> as MatDialogRef<
      WarningModalComponent,
      any
    >);

    component.ngOnInit();

    expect(locationSpy.back).toHaveBeenCalled();
  });
});
