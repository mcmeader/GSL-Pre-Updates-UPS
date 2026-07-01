import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { UserAdmin } from 'src/app/core/models/admin';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { HomeComponent } from './home.component';
import { HomeMessageService } from 'src/app/core/services/home/home-message.service';
import { MESSAGE_TYPE } from 'src/app/core/models/home/message.model';

class HomeMessageServiceStub {
  getCurrentMessages = jasmine.createSpy('getCurrentMessages').and.returnValue(
    of({
      response: {
        messages: [
          {
            id: 1,
            header: 'H1',
            body: 'B1',
            displayType: MESSAGE_TYPE.INFO,
            start: new Date(),
            end: new Date(),
          },
        ],
      },
    } as any),
  );
}

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  let mockUserSpy: jasmine.SpyObj<UserService>;

  const mockCurrentUser: UserAdmin = {
    loginId: '2',
    familyName: 'Shrute',
    givenName: 'Dwight',
    email: 'dwight.shrute@ups.com',
    enabled: true,
  } as UserAdmin;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, [
            'getCurrentUser$',
            'editUser',
            'setCurrentUser$',
          ]),
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['updateBannerType']),
        },
        { provide: HomeMessageService, useClass: HomeMessageServiceStub },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(mockCurrentUser));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('openProfile', () => {
    it('should not open the profile modal if session is invalid', () => {});

    it('should open profile modal on click', () => {});

    it('should call edit user api, refresh data, and show success banner if modal was closed with onExit false', () => {});
  });
});
