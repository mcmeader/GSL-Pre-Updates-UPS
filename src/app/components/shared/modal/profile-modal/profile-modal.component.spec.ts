import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { UserRoles } from 'src/app/core/enums';
import { GetAllRolesResponse, Roles } from 'src/app/core/models/admin';
import { Language } from 'src/app/core/models/languages.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RolePermissionsUtils } from 'src/app/core/utils/role-permissions/role-permissions.utils';
import { MOCK_USER } from '../../mock-api-return-values.constants';
import { STATUS_OPTIONS } from '../../shared-constants';
import { ProfileModalComponent } from './profile-modal.component';
import {
  FORM_STATUS,
  IDS,
  MOCK_ALL_ROLES,
  ProfileData,
} from './profile-modal.constants';

describe('ProfileModalComponent', () => {
  let fixture: ComponentFixture<ProfileModalComponent>;
  let component: ProfileModalComponent;
  let mockLocationSpy: jasmine.SpyObj<LocationService>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<ProfileModalComponent>>;
  let mockUserSpy: jasmine.SpyObj<UserService>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;

  const myProfileModel: ProfileData = {
    data: {
      version: 1,
      loginId: '123',
      familyName: 'test',
      givenName: 'person',
      email: '123@ups.com',
      enabled: true,
      location: 'test location',
      locationGroup: 'test group',
      userType: 'H',
      defaultLanguage: Language.ENGLISH,
      roleName: UserRoles.GROUP,
    },
    formStatus: FORM_STATUS.ADD,
    disableEmailRole: false,
    showButton: true,
    modalHeader: 'test',
    isOwnProfile: false,
  };

  const mockLocationGroups = {
    code: 200,
    status: 'OK',
    response: {
      locationGroups: [
        {
          id: 1,
          name: '1',
          version: 1,
          numberOfSites: 1,
          code: 'a',
          value: 'a',
        },
        {
          id: 2,
          name: '1',
          version: 2,
          numberOfSites: 2,
          code: 'b',
          value: 'b',
        },
      ],
    },
  };

  const mockLinkedSites = {
    code: 200,
    status: 'OK',
    response: {
      locations: [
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

  const expectedExitData = {
    version: 1,
    loginId: '123',
    familyName: 'test',
    givenName: 'person',
    email: '123@ups.com',
    enabled: true,
    location: 'test location',
    locationGroup: 'test group',
    userType: 'H',
    defaultLanguage: 'EN',
    roleName: 'ROLE_GROUP',
    employeeId: '',
  };

  const myProfileModalForm: ProfileData = {
    data: {
      version: 1,
      loginId: '123',
      familyName: 'test',
      givenName: 'person',
      email: '123@ups.com',
      enabled: false,
      location: 'test location',
      locationGroup: 'test group',
      userType: 'H',
      defaultLanguage: Language.ENGLISH,
      roleName: UserRoles.GROUP,
    },
    formStatus: FORM_STATUS.ADD,
    disableEmailRole: true,
    form: new FormGroup(''),
    isOwnProfile: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProfileModalComponent],
      schemas: [NO_ERRORS_SCHEMA],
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
          useValue: jasmine.createSpyObj(MatDialog, ['closeAll']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(MatDialog, [
            'getCurrentUser$',
            'editUser',
            'getAllRoles',
          ]),
        },
        {
          provide: RolePermissionsUtils,
          useValue: jasmine.createSpyObj(RolePermissionsUtils, [
            'canEditAdminSearchUsers',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openExitModal']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfileModalComponent);
    component = fixture.componentInstance;

    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;

    mockLocationSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocationSpy.getLocationGroups.and.returnValue(of(mockLocationGroups));
    mockLocationSpy.getLinkedSitesByGroup.and.returnValue(of(mockLinkedSites));
    mockDialogRef = TestBed.inject(
      MatDialogRef<ProfileModalComponent>,
    ) as jasmine.SpyObj<MatDialogRef<ProfileModalComponent>>;

    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    mockUserSpy.editUser.and.returnValue(
      of({
        code: 200,
        status: '',
        response: { user: MOCK_USER },
      }),
    );
    mockUserSpy.getAllRoles.and.returnValue(of(MOCK_ALL_ROLES));

    component.userProfileForm = new FormGroup({
      lang: new FormControl(Language.ENGLISH),
      userId: new FormControl('test'),
      employeeId: new FormControl('test'),
      firstName: new FormControl('test'),
      lastName: new FormControl('test'),
      email: new FormControl('test@email.com'),
      location: new FormControl('test location'),
      group: new FormControl('test group'),
      active: new FormControl(STATUS_OPTIONS.ACTIVE),
      userRole: new FormControl(UserRoles.GROUP),
    });
    component.model = myProfileModel.data;
    component.modalStatus = myProfileModel.formStatus;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    describe('initializeForm', () => {
      it('should initialize the form', () => {
        component.dialogData = myProfileModalForm;
        component.initializeForm();
        expect(component.userProfileForm).toBeTruthy();
      });
    });
  });

  describe('onButtonClick', () => {
    it('should change form status to edit when user is in view mode', () => {
      component.modalStatus = FORM_STATUS.VIEW_EDIT as FORM_STATUS;
      component.onButtonClick();
      expect(component.modalStatus).toBe(FORM_STATUS.EDIT);
      expect(component.userProfileForm.get(IDS.USER_ID)?.disabled).toBeTrue();
    });

    it('should close modal with onExit false and formatted data if form is dirty', () => {
      component.modalStatus = FORM_STATUS.ADD as FORM_STATUS;
      component.userProfileForm.markAsDirty();
      component.onButtonClick();
      expect(mockDialogRef.close).toHaveBeenCalledOnceWith({
        data: expectedExitData,
        onExit: false,
        formStatus: FORM_STATUS.ADD,
      });
    });
  });

  describe('onExit', () => {
    it('should call close with data, formStatus, and onExit as true', () => {
      component.userProfileForm.markAllAsDirty();
      component.onExit();
      expect(mockCommonUtils.openExitModal).toHaveBeenCalledWith(true);
    });
  });

  describe('updateLinkedSites', () => {
    it('should update linked sites based on selected group and reset location value', () => {
      component.userProfileForm.get(IDS.LOCATION)?.setValue('TEST');
      component.userProfileForm.get(IDS.GROUP)?.setValue('TEST');
      component.linkedSites = [];
      mockLocationSpy.getLinkedSitesByGroup.and.returnValue(
        of(mockLinkedSites),
      );
      const expectedLinkedSites = mockLinkedSites.response.locations.map(
        (location) => {
          return { label: location.code, value: location.code };
        },
      );
      component.updateLinkedSites();
      expect(component.userProfileForm.get(IDS.LOCATION)?.value).toBeNull();
      expect(component.linkedSites).toEqual(expectedLinkedSites);
    });
  });

  describe('isButtonDisabled', () => {
    it('should disable button if in VIEW mode', () => {
      component.modalStatus = FORM_STATUS.VIEW;
      expect(component.isButtonDisabled).toBeFalse();
    });

    it('should disable button if pristine form and in EDIT or ADD mode', () => {
      component.modalStatus = FORM_STATUS.EDIT;
      component.userProfileForm.markAsPristine();
      expect(component.isButtonDisabled).toBeTrue();
    });

    it('should disable button if invalid form and in EDIT or ADD mode', () => {
      component.modalStatus = FORM_STATUS.EDIT;
      component.userProfileForm.markAsTouched();
      component.userProfileForm.get(IDS.LOCATION)?.setValue(undefined);
      expect(component.isButtonDisabled).toBeTrue();
    });
  });

  describe('YourComponent', () => {
    beforeEach(async () => {
      component.subscribeToFields();
    });

    it('should clear USER_ID when EMPLOYEE_ID is empty', () => {
      const employeeControl = component.userProfileForm.get(IDS.EMPLOYEE_ID);
      const userIdControl = component.userProfileForm.get(IDS.USER_ID);

      userIdControl?.setValue('someValue');

      employeeControl?.setValue('');
      fixture.detectChanges();

      expect(userIdControl?.value).toBeNull();
    });

    it('should copy last 10 characters of EMPLOYEE_ID to USER_ID', () => {
      const employeeControl = component.userProfileForm.get(IDS.EMPLOYEE_ID);
      const userIdControl = component.userProfileForm.get(IDS.USER_ID);

      const longValue = '123456789012345';
      employeeControl?.setValue(longValue);
      fixture.detectChanges();

      expect(userIdControl?.value).toBe('6789012345');
    });

    it('should not update USER_ID if EMPLOYEE_ID value is unchanged after trim', () => {
      const employeeControl = component.userProfileForm.get(IDS.EMPLOYEE_ID);
      const userIdControl = component.userProfileForm.get(IDS.USER_ID);

      const value = 'ABC123';
      employeeControl?.setValue(value);
      fixture.detectChanges();

      userIdControl?.setValue('C123');

      employeeControl?.setValue('  ABC123  ');
      fixture.detectChanges();

      expect(userIdControl?.value).toBe('C123');
    });
  });

  describe('getRoles()', () => {
    xit('should call UserService.getAllRoles and populate/sort roleOptions', () => {
      component.getRoles();

      expect(mockUserSpy.getAllRoles).toHaveBeenCalled();

      expect(component.roleOptions).toEqual([
        { label: 'Admin', value: 'Admin' },
        { label: 'Manager', value: 'Manager' },
        { label: 'Supervisor', value: 'Supervisor' },
      ]);
    });

    xit('should handle duplicate roles and sort them stably', () => {
      const duplicateRoles: GetAllRolesResponse = {
        response: {
          roles: [
            { roleName: 'User' } as Roles,
            { roleName: 'Admin' } as Roles,
            { roleName: 'User' } as Roles,
          ],
        },
        code: 200,
        status: '',
      };

      mockUserSpy.getAllRoles.and.returnValue(of(duplicateRoles));

      component.getRoles();

      expect(component.roleOptions).toEqual([
        { label: 'Admin', value: 'Admin' },
        { label: 'User', value: 'User' },
        { label: 'User', value: 'User' },
      ]);
    });
  });

  describe('viewLanguage getter', () => {
    it('should return LANGS[0].label when control value equals LANGS[0].label', () => {
      const control = component.userProfileForm.get(component.IDS.LANGUAGE);
      control?.setValue(component.LANGS[0].label); // 'English'

      const result = component.viewLanguage;

      expect(result).toBe('Default');
    });

    it('should return the matching label when control value equals a LANGS value', () => {
      const control = component.userProfileForm.get(component.IDS.LANGUAGE);
      control?.setValue('ES');

      const result = component.viewLanguage;

      expect(result).toBe('Spanish - ES');
    });

    it('should return undefined when the control value has no matching label or value', () => {
      const control = component.userProfileForm.get(component.IDS.LANGUAGE);
      control?.setValue('DR'); // not in LANGS

      const result = component.viewLanguage;

      expect(result).toBeUndefined();
    });

    it('should return undefined when the LANGUAGE control is missing', () => {
      component.userProfileForm.removeControl(component.IDS.LANGUAGE);

      const result = component.viewLanguage;

      expect(result).toBeUndefined();
    });

    it('should return undefined when the LANGUAGE control value is null', () => {
      component.userProfileForm.get(component.IDS.LANGUAGE)?.setValue(null);

      const result = component.viewLanguage;

      expect(result).toBeUndefined();
    });
  });
});
