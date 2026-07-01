import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { UserRoles } from '@enums/';
import type { UserAdmin } from '@models/admin/user-admin.model';
import { DEFAULT_LANGUAGE } from '@models/languages.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { MOCK_GET_USER } from '../../mock-api-return-values.constants';
import { ProfileModalComponent } from './profile-modal.component';
import type { ProfileData } from './profile-modal.constants';
import { FORM_STATUS, IDS, MOCK_ALL_ROLES } from './profile-modal.constants';

describe('ProfileModalComponent', () => {
  let fixture: ComponentFixture<ProfileModalComponent>;
  let component: ProfileModalComponent;
  let mockLocationSpy: MockedObject<LocationService>;
  let mockDialogRef: MockedObject<MatDialogRef<ProfileModalComponent>>;
  let dialogSpy: MockedObject<MatDialog>;
  let mockUserSpy: MockedObject<UserService>;

  let serviceProviderSpy: MockedObject<RuntimeServiceProvider>;
  const mockCurrentUser: UserAdmin = {
    loginId: '2',
    familyName: 'Shrute',
    givenName: 'Dwight',
    email: 'dwight.shrute@ups.com',
    enabled: true,
  } as UserAdmin;

  const myProfileModel: ProfileData = {
    data: {
      version: 1,
      loginId: '123',
      familyName: 'test',
      givenName: 'person',
      email: '123@ups.com',
      enabled: true,
      locationId: 785182997,
      locationGroupId: 785182997,
      locationName: 'test location',
      locationGroupName: 'test group',
      locationCode: '123TEST',
      locationGroupCode: 'TEST',
      userType: 'H',
      sciIndicator: 0,
      defaultLanguage: DEFAULT_LANGUAGE,
      roleName: UserRoles.GROUP,
      handheldSupervisor: false,
    },
    formStatus: FORM_STATUS.ADD,
    disableEmailRole: false,
    showButton: true,
    modalHeader: 'test',
  };

  const mockLocationGroups = {
    code: 200,
    status: 'OK',
    response: [
      {
        id: 1,
        name: '1',
        version: 1,
        siteCount: 1,
        code: 'a',
        value: 'a',
      },
      {
        id: 2,
        name: '2',
        version: 2,
        siteCount: 2,
        code: 'b',
        value: 'b',
      },
    ],
  };

  const mockLinkedSites = {
    code: 200,
    status: 'OK',
    response: {
      linkedSitesPerGroup: [
        {
          id: 1,
          name: 'a',
          code: 'a',
          slic: 'a',
        },
        {
          id: 2,
          name: 'b',
          code: 'b',
          slic: 'b',
        },
      ],
    },
  };

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [ProfileModalComponent],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: myProfileModel,
        },
        {
          provide: MatDialogRef<ProfileModalComponent>,
          useValue: jasmine.createSpyObj(MatDialogRef<ProfileModalComponent>, [
            'close',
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
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(MatDialog, [
            'getCurrentUser$',
            'editUser',
            'getAllRoles',
            'createUser',
          ]),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfileModalComponent);
    component = fixture.componentInstance;

    mockLocationSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    mockLocationSpy.getLocationGroups.mockReturnValue(of(mockLocationGroups));
    mockLocationSpy.getLinkedSitesByGroup.mockReturnValue(of(mockLinkedSites));
    mockDialogRef = TestBed.inject(
      MatDialogRef<ProfileModalComponent>,
    ) as MockedObject<MatDialogRef<ProfileModalComponent>>;

    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);

    mockUserSpy = TestBed.inject(UserService) as MockedObject<UserService>;
    mockUserSpy.getCurrentUser$.mockReturnValue(of(mockCurrentUser));
    mockUserSpy.editUser.mockReturnValue(of(MOCK_GET_USER));
    mockUserSpy.createUser.mockReturnValue(of(MOCK_GET_USER));
    mockUserSpy.getAllRoles.mockReturnValue(of(MOCK_ALL_ROLES));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as MockedObject<RuntimeServiceProvider>;
    serviceProviderSpy.getService.mockReturnValue(of(mockUserSpy));
    component.dialogData = myProfileModel;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onButtonClick', () => {
    it('should change form status to edit when user is in view mode', () => {
      component.modalStatus = FORM_STATUS.VIEW_EDIT as FORM_STATUS;
      component.onButtonClick();
      expect(component.modalStatus).toBe(FORM_STATUS.EDIT);
    });
  });

  describe('onExit', () => {
    it('should call close with data, formStatus, and onExit as true', () => {
      component.onExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });

  describe('isButtonDisabled', () => {
    it('should disable button if in VIEW mode', () => {
      component.modalStatus = FORM_STATUS.VIEW;
      expect(component.isButtonDisabled).toBe(false);
    });

    it.skip('should disable button if pristine form and in EDIT or ADD mode', () => {
      component.modalStatus = FORM_STATUS.EDIT;
      component.userProfileForm.markAsPristine();
      expect(component.isButtonDisabled).toBe(true);
    });

    it('should disable button if invalid form and in EDIT or ADD mode', () => {
      component.modalStatus = FORM_STATUS.EDIT;
      component.userProfileForm.markAsTouched();
      component.userProfileForm.get(IDS.LOCATION)?.setValue(undefined);
      expect(component.isButtonDisabled).toBe(true);
    });
  });
  describe('onSave', () => {
    it('should call onSave and open edit mode when status is view', () => {
      component.modalStatus = FORM_STATUS.VIEW;
      const edit = vi.spyOn(component, 'onButtonClick');
      component.onButtonClick();
      expect(edit).toHaveBeenCalled();
    });
    it('should call onSave and submit form data', () => {
      component.modalStatus = FORM_STATUS.EDIT;
      const submit = vi.spyOn(component, 'onButtonClick');
      component.onButtonClick();
      expect(submit).toHaveBeenCalled();
    });
  });
  describe('onReset', () => {
    it('should reset form data when onReset method call', () => {
      component.modalStatus = FORM_STATUS.VIEW_EDIT;
      const form = vi.spyOn(component, 'initializeForm');
      component.onButtonClick();
      expect(form).toHaveBeenCalled();
    });
  });
  describe('onClose', () => {
    it('should close modal when onClose method call', () => {
      component.onExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
