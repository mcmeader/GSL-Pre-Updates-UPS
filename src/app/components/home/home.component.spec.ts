import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { MatDialog } from '@angular/material/dialog';
import type { UserAdmin } from '@models/admin/user-admin.model';
import { UserService } from '@services/admin/user/user.service';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { HomeComponent } from './home.component';
describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  let mockUserSpy: MockedObject<UserService>;

  const mockCurrentUser: UserAdmin = {
    loginId: '2',
    familyName: 'Shrute',
    givenName: 'Dwight',
    email: 'dwight.shrute@ups.com',
    enabled: true,
  } as UserAdmin;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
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
    mockUserSpy = TestBed.inject(UserService) as MockedObject<UserService>;
    mockUserSpy.getCurrentUser$.mockReturnValue(of(mockCurrentUser));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
