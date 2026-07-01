import { Location } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MSAL_INTERCEPTOR_CONFIG,
  MsalBroadcastService,
  MsalInterceptorConfiguration,
  MsalService,
} from '@azure/msal-angular';
import { AuthenticationResult, InteractionStatus } from '@azure/msal-browser';
import { BehaviorSubject, EMPTY, of, throwError } from 'rxjs';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { AuthenticationService } from './authentication.service';

const mockMsalService = {
  instance: {
    enableAccountStorageEvents: jasmine.createSpy('enableAccountStorageEvents'),
    getAllAccounts: jasmine.createSpy('getAllAccounts').and.returnValue([]),
    getActiveAccount: jasmine
      .createSpy('getActiveAccount')
      .and.returnValue(null),
    setActiveAccount: jasmine.createSpy('setActiveAccount'),
  },
  handleRedirectObservable: jasmine
    .createSpy('handleRedirectObservable')
    .and.returnValue(of(true)),
  acquireTokenSilent: jasmine
    .createSpy('acquireTokenSilent')
    .and.returnValue(of({ accessToken: 'abc123' })),
  acquireTokenRedirect: jasmine
    .createSpy('acquireTokenRedirect')
    .and.returnValue(EMPTY),
  loginRedirect: jasmine.createSpy('loginRedirect').and.returnValue(of(true)),
};

const mockMsalBroadcastService = {
  msalSubject$: new BehaviorSubject<any>(null),
  inProgress$: new BehaviorSubject<InteractionStatus>(InteractionStatus.None),
};

const mockUserService = {
  getUser: jasmine
    .createSpy('getUser')
    .and.returnValue(of({ response: { user: { roleName: 'Admin' } } })),
  setCurrentUser$: jasmine.createSpy('setCurrentUser$'),
};

const mockLocation = {
  normalize: jasmine.createSpy('normalize').and.callFake((url: string) => url),
};

describe('AuthenticationService', () => {
  let service: AuthenticationService;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        AuthenticationService,
        { provide: MsalService, useValue: mockMsalService },
        { provide: MsalBroadcastService, useValue: mockMsalBroadcastService },
        { provide: UserService, useValue: mockUserService },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBanner',
            'updateLoadingModal',
            'lockUpdateLoadingModal',
          ]),
        },
        { provide: Location, useValue: mockLocation },
        {
          provide: MSAL_INTERCEPTOR_CONFIG,
          useValue: {
            authRequest: { scopes: ['test'] },
          } as unknown as MsalInterceptorConfiguration,
        },
      ],
    });

    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;
    service = TestBed.inject(AuthenticationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  xdescribe('init', () => {
    it('should initialize MSAL settings', () => {
      spyOn<any>(service, 'msalBroadcastSubject').and.callThrough();
      spyOn<any>(service, 'msalBroadcastInProgress').and.callThrough();

      service.init();

      expect(
        mockMsalService.instance.enableAccountStorageEvents,
      ).toHaveBeenCalled();
      expect(service['msalBroadcastSubject']).toHaveBeenCalled();
      expect(service['msalBroadcastInProgress']).toHaveBeenCalled();
    });
  });

  xdescribe('handleRedirect', () => {
    it('should return false if no accounts exist and not redirect', () => {
      mockMsalService.handleRedirectObservable.and.returnValue(of(null));
      mockMsalService.instance.getAllAccounts.and.returnValue([]);

      service.handleRedirect().subscribe((value) => {
        expect(value).toBeFalse();
      });
    });

    it('should trigger password reset redirect when AADB2C90118 error occurs', (done) => {
      mockMsalService.handleRedirectObservable.and.returnValue(
        throwError(() => ({
          errorMessage: 'AADB2C90118: user resets password',
        })),
      );

      service.handleRedirect().subscribe({
        next: () => {
          expect(mockMsalService.loginRedirect).toHaveBeenCalled();
          done();
        },
      });
    });
  });

  describe('getDestinationUrl', () => {
    it('should compute destination URL', () => {
      const result = service.getDestinationUrl();
      expect(mockCommonUtils.updateBanner).toHaveBeenCalledWith(false);
      expect(result).toBeTruthy();
    });
  });

  describe('getAuthRequest', () => {
    it('should return merged auth request', () => {
      const account: any = { username: 'x' };
      const req = service.getAuthRequest(account);

      expect(req.account).toEqual(account);
    });
  });

  describe('acquireToken', () => {
    it('should fallback to interactive token acquisition when silent fails', (done) => {
      const request: any = {};
      const scopes = ['s1'];

      // Silent fails
      mockMsalService.acquireTokenSilent.and.returnValue(
        throwError(() => new Error('Silent failed')),
      );

      // inProgress$ = None triggers fallback
      mockMsalBroadcastService.inProgress$.next(InteractionStatus.None);

      spyOn<any>(service, 'acquireTokenInteractively').and.returnValue(
        of({
          accessToken: 'abc',
        } as AuthenticationResult),
      );

      service.acquireToken(request, scopes, {} as any).subscribe((result) => {
        expect(result.accessToken).toBe('abc');
        done();
      });
    });
  });
});
