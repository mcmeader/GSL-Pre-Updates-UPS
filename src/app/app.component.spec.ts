import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import {
  MsalBroadcastService,
  MsalModule,
  MsalService,
} from '@azure/msal-angular';
import { EventType } from '@azure/msal-browser';
import { of, Subject } from 'rxjs';
import { AppComponent } from './app.component';
import {
  MOCK_LINKED_SITES,
  MOCK_USER,
} from './components/shared/mock-api-return-values.constants';
import { AuthenticationService } from './core/auth/authentication/authentication.service';
import { LocationService } from './core/services/admin/location/location.service';
import { UserService } from './core/services/user/user.service';
import { CommonUtils } from './core/utils/common/common.utils';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  let userSpy: jasmine.SpyObj<UserService>;
  let locationSpy: jasmine.SpyObj<LocationService>;
  let titleSpy: jasmine.SpyObj<Title>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  // Router.events as Subject so we can emit route changes
  const routeEvents$ = new Subject<any>();
  const mockRoute = {
    navigateByUrl: () => {},
    navigate: () => {},
    events: routeEvents$.asObservable(),
  } as unknown as Router;

  const afterOpened$ = new Subject<MatDialogRef<any>>();

  const matDialogMock = {
    open: jasmine.createSpy('open'),
    afterOpened: afterOpened$.asObservable(),
  };

  const mockMsalService = {
    instance: {
      getActiveAccount: () => ({
        environment: 'some.env.test',
        tenantId: 'test123',
        username: 'test@ups.com',
        localAccountId: '1234',
        authorityType: 'TEST',
        tenantProfiles: {},
        idTokenClaims: {
          exp: 1111111111111,
          nbf: 1111111111111,
          ver: '9000.1',
          iss: 'test',
          sub: 'd123',
          aud: '2abc',
          nonce: 'nonce-berries',
          iat: 1111111111111,
          auth_time: 1111111111111,
          idp: 'true',
          given_name: 'Tester',
          family_name: 'AtUPS',
          extension_email: '1234asdfu@ups.com',
          emails: ['1234asdf@ups.com'],
          tfp: 'Test_testing',
          at_hash: '987654321',
        },
        idToken: 'test_token_goes_here',
      }),
      getAllAccounts: () => [{}],
      setActiveAccount: () => {},
      enableAccountStorageEvents: () => {},
    },
  } as unknown as MsalService;

  const mockMsalBroadcastService = {
    msalSubject$: of({
      eventType: EventType.ACCOUNT_ADDED,
    }),
    inProgress$: of(() => {}),
  } as unknown as MsalBroadcastService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [MsalModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: Title,
          useValue: jasmine.createSpyObj(Title, ['setTitle']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBanner',
            'showBanner',
            'showLoadingModal',
            'hideLoadingModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, [
            'getUser',
            'setCurrentUser$',
            'getCurrentUser$',
            'editUser',
          ]),
        },
        {
          provide: MatDialog,
          useValue: matDialogMock,
        },
        {
          provide: MsalService,
          useValue: mockMsalService,
        },
        {
          provide: MsalBroadcastService,
          useValue: mockMsalBroadcastService,
        },
        {
          provide: AuthenticationService,
          useValue: jasmine.createSpyObj(AuthenticationService, [
            'init',
            'getIsValidSession$',
          ]),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLinkedSitesByGroup',
            'getLocationGroups',
          ]),
        },
        {
          provide: Router,
          useValue: mockRoute,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;

    userSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    locationSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    titleSpy = TestBed.inject(Title) as jasmine.SpyObj<Title>;
    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilsSpy.showBanner.and.returnValue(false);
    userSpy.getUser.and.returnValue(
      of({
        code: 200,
        status: '',
        response: {
          user: MOCK_USER,
        },
      }),
    );

    userSpy.editUser.and.returnValue(
      of({
        code: 200,
        status: '',
        response: {
          user: MOCK_USER,
        },
      }),
    );

    userSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    locationSpy.getLinkedSitesByGroup.and.returnValue(of(MOCK_LINKED_SITES));

    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('banner should close on changing route', () => {
      commonUtilsSpy.updateBanner.calls.reset();

      // Simulate a route change
      routeEvents$.next(new NavigationEnd(1, '/from', '/to'));

      expect(commonUtilsSpy.updateBanner).toHaveBeenCalledWith(false);
      expect(commonUtilsSpy.updateBanner).toHaveBeenCalledTimes(1);
    });

    it('banner should close on opening a modal', () => {
      commonUtilsSpy.updateBanner.calls.reset();

      // Simulate dialog open
      afterOpened$.next({} as MatDialogRef<any>);

      expect(commonUtilsSpy.updateBanner).toHaveBeenCalledWith(false);
      expect(commonUtilsSpy.updateBanner).toHaveBeenCalledTimes(1);
    });

    it('should update title', () => {
      expect(titleSpy.setTitle).toHaveBeenCalled();
      // If you know the exact constant, assert with it:
      // expect(titleSpy.setTitle).toHaveBeenCalledWith(DISPLAY_CONSTANTS.APP_NAME.WEB);
    });
  });

  xdescribe('handleUserLanguage', () => {
    let originalLocation: Location;
    let router: Router;
    let navSpy: jasmine.Spy<(url: string) => Promise<boolean> | boolean>;

    // defensive: stub any code path that might try to trigger a real reload
    let assignSpy: jasmine.Spy<(url: string) => void>;
    let replaceSpy: jasmine.Spy<(url: string) => void>;
    let reloadSpy: jasmine.Spy<() => void>;
    let hrefSetSpy: jasmine.Spy<(url: string) => void>;

    beforeEach(() => {
      // Spy on Router navigateByUrl (this is the path your component uses now)
      router = TestBed.inject(Router);
      navSpy = spyOn(router, 'navigateByUrl').and.stub();

      // Keep original location to restore later
      originalLocation = window.location as unknown as Location;

      // Build a safe, controllable fake location object
      let fakePathname = '/en/context.html';
      let fakeHref = 'http://localhost:9876/en/context.html';

      const fakeLocation: Partial<Location> = {
        protocol: 'http:',
        host: 'localhost:9876',
        // Only what you need; getters/setters ensure no real navigation occurs
        get pathname() {
          return fakePathname;
        },
        set pathname(v: string) {
          fakePathname = v;
        },
        get href() {
          return fakeHref;
        },
        set href(v: string) {
          // swallow writes, no navigation
          fakeHref = v;
        },
        assign: (_: string) => {
          /* no-op */
        },
        replace: (_: string) => {
          /* no-op */
        },
        reload: () => {
          /* no-op */
        },
      };

      // Override window.location with our safe fake
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: fakeLocation,
      });

      // Spy on navigation methods to assert no real nav happens
      assignSpy = spyOn(window.location, 'assign' as any).and.callFake(
        () => {},
      );
      replaceSpy = spyOn(window.location, 'replace' as any).and.callFake(
        () => {},
      );
      reloadSpy = spyOn(window.location, 'reload' as any).and.callFake(
        () => {},
      );
      hrefSetSpy = spyOnProperty(window.location, 'href', 'set').and.callFake(
        (url: string) => {
          (window.location as any).__href = url; // record without navigating
        },
      );
    });

    afterEach(() => {
      // Restore real window.location after each test
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: originalLocation,
      });
    });

    it('should navigate to the user default language when current path is a different language', () => {
      // Arrange
      const user$ = new Subject<any>();
      (
        TestBed.inject(UserService) as jasmine.SpyObj<UserService>
      ).getCurrentUser$.and.returnValue(user$.asObservable());

      // Make matchLocale deterministic
      spyOn<any>(component as any, 'matchLocale').and.returnValue('es');

      // Start from an English-prefixed path
      (window.location as any).pathname = '/en/context.html';

      // Re-run handler to subscribe to the new stream
      (component as any).handleUserLanguage();

      // Act: skip(1) requires 2 emissions
      user$.next(undefined);
      user$.next({ defaultLanguage: 'es' });

      // Assert: Router is used; no browser reload occurred
      expect(navSpy).toHaveBeenCalledWith('/es/context.html');
      expect(navSpy).toHaveBeenCalledTimes(1);
      expect(assignSpy).not.toHaveBeenCalled();
      expect(replaceSpy).not.toHaveBeenCalled();
      expect(reloadSpy).not.toHaveBeenCalled();
      expect(hrefSetSpy).not.toHaveBeenCalled();
    });

    it('should NOT navigate if already on the user default language path', () => {
      const user$ = new Subject<any>();
      (
        TestBed.inject(UserService) as jasmine.SpyObj<UserService>
      ).getCurrentUser$.and.returnValue(user$.asObservable());

      spyOn<any>(component as any, 'matchLocale').and.returnValue('es');

      (window.location as any).pathname = '/es/context.html';

      (component as any).handleUserLanguage();

      user$.next(undefined);
      user$.next({ defaultLanguage: 'es' });

      expect(navSpy).not.toHaveBeenCalled();
      expect(assignSpy).not.toHaveBeenCalled();
      expect(replaceSpy).not.toHaveBeenCalled();
      expect(reloadSpy).not.toHaveBeenCalled();
      expect(hrefSetSpy).not.toHaveBeenCalled();
    });

    it("should NOT navigate when path is '/' and default language is 'en'", () => {
      const user$ = new Subject<any>();
      (
        TestBed.inject(UserService) as jasmine.SpyObj<UserService>
      ).getCurrentUser$.and.returnValue(user$.asObservable());

      spyOn<any>(component as any, 'matchLocale').and.returnValue('en');

      (window.location as any).pathname = '/';

      (component as any).handleUserLanguage();

      user$.next(undefined);
      user$.next({ defaultLanguage: 'en' });

      expect(navSpy).not.toHaveBeenCalled();
      expect(assignSpy).not.toHaveBeenCalled();
      expect(replaceSpy).not.toHaveBeenCalled();
      expect(reloadSpy).not.toHaveBeenCalled();
      expect(hrefSetSpy).not.toHaveBeenCalled();
    });
  });
});
