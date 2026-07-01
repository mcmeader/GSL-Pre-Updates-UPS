import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { UserAdmin } from 'src/app/core/models/admin/user-admin.model';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { HomeComponent } from './home.component';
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
      declarations: [HomeComponent],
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
});
