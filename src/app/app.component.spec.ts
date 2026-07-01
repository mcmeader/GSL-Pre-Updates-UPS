import type { MockedObject } from 'vitest';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import {
  MsalBroadcastService,
  MsalModule,
  MsalService,
} from '@azure/msal-angular';
import { EventType } from '@azure/msal-browser';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import {
  MOCK_LINKED_SITES,
  MOCK_USER,
} from './components/shared/mock-api-return-values.constants';
import { AuthenticationService } from './core/auth/authentication.service';
import { LocationService } from './core/services/admin/location/location.service';
import { UserService } from './core/services/admin/user/user.service';
import { CommonUtils } from './core/utils/common/common.utils';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let dialogSpy: MockedObject<MatDialog>;
  let userSpy: MockedObject<UserService>;
  let locationSpy: MockedObject<LocationService>;
  let authSpy: MockedObject<AuthenticationService>;

  const mockMsalService = {
    instance: {
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      getActiveAccount: () => {
        return {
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
        };
      },
      getAllAccounts: () => [{}],
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      setActiveAccount: () => {},
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      enableAccountStorageEvents: () => {},
    },
  } as unknown as MsalService;
  const mockMsalBroadcastService = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    msalSubject$: of({
      eventType: EventType.ACCOUNT_ADDED,
    }),
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    inProgress$: of(() => {}),
  } as unknown as MsalBroadcastService;
  const mockRoute = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    navigateByUrl: () => {},
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    navigate: () => {},
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    events: of({}),
  } as unknown as Router;
  const mockCommonUtils = {
    showLoadingModal$: of({}),
    showBanner$: of({}),
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    updateLoadingModal: () => {},
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    updateBannerType: () => {},
  } as unknown as Router;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [MsalModule, AppComponent],
      providers: [
        {
          provide: Title,
          useValue: jasmine.createSpyObj(Title, ['setTitle']),
        },
        {
          provide: CommonUtils,
          useValue: mockCommonUtils,
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, [
            'getUser',
            'setCurrentUser$',
            'editUser',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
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
          useValue: jasmine.createSpyObj(MatDialog, [
            'getLinkedSitesByGroup',
            'getLocationGroups',
          ]),
        },
        {
          provide: Router,
          useValue: mockRoute,
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    userSpy = TestBed.inject(UserService) as MockedObject<UserService>;
    locationSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;

    userSpy.getUser.mockReturnValue(
      of({
        code: 200,
        status: '',
        response: {
          user: MOCK_USER,
        },
      }),
    );
    userSpy.editUser.mockReturnValue(
      of({
        code: 200,
        status: '',
        response: {
          user: MOCK_USER,
        },
      }),
    );
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<typeof component>);
    locationSpy.getLinkedSitesByGroup.mockReturnValue(of(MOCK_LINKED_SITES));
    authSpy = TestBed.inject(
      AuthenticationService,
    ) as MockedObject<AuthenticationService>;
    authSpy.getIsValidSession$.mockReturnValue(of(true));
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });
});
