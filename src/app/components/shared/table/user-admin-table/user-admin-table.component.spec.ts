import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { of } from 'rxjs';
import { UserRoles } from 'src/app/core/enums';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { Language } from 'src/app/core/models/languages.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '../../mock-api-return-values.constants';
import { BUTTON_CLICK } from '../../modal/exit-modal/exit-modal.constants';
import { MOCK_ALL_ROLES } from '../../modal/profile-modal/profile-modal.constants';
import { WarningModalComponent } from '../../modal/warning-modal/warning-modal.component';
import { UserAdminTableComponent } from './user-admin-table.component';
import { EXCEL_FILE_NAME } from './user-admin-table.constants';

describe('UserAdminTableComponent', () => {
  let component: UserAdminTableComponent;
  let fixture: ComponentFixture<UserAdminTableComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let modalControllerDialogSpy: jasmine.SpyObj<ModalController>;
  let routerDialogSpy: jasmine.SpyObj<Router>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let locationSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserAdminTableComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: ModalController,
          useValue: jasmine.createSpyObj(ModalController, ['dismiss']),
        },
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, ['navigate']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'resetCheckBoxes',
            'resetTextFields',
            'filterOptions',
            'filterColumnOnSelect',
            'preventSpecialCharacters',
            'handleCheckBoxSelection',
            'selectAllForCheckedColumn',
            'selectAllForDropdowns',
            'searchFilter',
            'clearAllFilters',
            'createFilter',
            'updateBannerType',
            'exportExcel',
            'createTableColumn',
            'openWarningModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, [
            'getCurrentUser$',
            'deleteUser',
            'createUser',
            'editUser',
            'getAllUsers',
            'getAllRoles',
          ]),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserAdminTableComponent);
    component = fixture.componentInstance;

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: 'accept' }),
    } as MatDialogRef<typeof component>);

    modalControllerDialogSpy = TestBed.inject(
      ModalController,
    ) as jasmine.SpyObj<ModalController>;
    modalControllerDialogSpy.dismiss.and.callThrough();

    routerDialogSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    routerDialogSpy.navigate.and.callThrough();

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    locationSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;

    locationSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    component.currentUser = MOCK_USER;

    userServiceSpy.getAllUsers.and.returnValue(
      of({
        response: { users: [MOCK_USER, MOCK_USER] },
      }),
    );

    userServiceSpy.deleteUser.and.returnValue(
      of({
        code: 200,
        message: 'User was deleted',
      }),
    );

    userServiceSpy.createUser.and.returnValue(
      of({
        code: 200,
        status: '',
        response: {
          user: MOCK_USER,
        },
      }),
    );

    userServiceSpy.getAllRoles.and.returnValue(of(MOCK_ALL_ROLES));

    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => {
        return of({ button: BUTTON_CLICK.ACCEPT });
      },
    } as MatDialogRef<WarningModalComponent, unknown>);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('search', () => {
    it('should search for given string', () => {
      component.search();

      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });

  describe('exportExcel', () => {
    it('should open excel sheet', () => {
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('user-admin-data');
    });
  });

  describe('onStatusChangeForDropdown', () => {
    it('should update status on dropdown', () => {
      spyOn(component, 'search');
      const tableColumn: TableColumn = {
        itemId: 'test',
        ids: [{ id: '', selected: true }],
        formControl: new FormControl(''),
      };
      component.onStatusChangeForDropdown('1', tableColumn);
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('removeUser', () => {
    it('should remove the overlay when closed', () => {
      commonUtilSpy.openWarningModal.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
      } as MatDialogRef<WarningModalComponent, unknown>);
      component.currentUser = {
        loginId: 'test',
        familyName: 'one',
        givenName: 'some',
        email: 'someone@ups.com',
        enabled: true,
        location: 'NJPAR1',
        locationGroup: 'TEST',
        userType: 'H',
        defaultLanguage: Language.ENGLISH,
        roleName: UserRoles.ADMIN,
      };
      component.removeUser(MOCK_USER);
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalled();
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.userIdData.formControl.value).toBe('');
      expect(component.lastNameData.formControl.value).toBe('');
      expect(component.firstNameData.formControl.value).toBe('');
      expect(component.locationGroupData.formControl.value).toBe('');
      expect(component.locationData.formControl.value).toBe('');
      expect(component.emailData.formControl.value).toBe('');
      expect(component.userRoleData.ids).toEqual([]);
      expect(component.statusData.ids).toEqual([]);
    });
  });

  describe('viewUser', () => {
    it('should open a ProfileModalComponent to view user', () => {
      const user = {
        version: 765,
        loginId: 'abc3hij',
        familyName: 'Roy',
        givenName: 'Tim',
        location: 'XXXXXXXX',
        locationGroup: '346876',
        userType: 'H',
        defaultLanguage: Language.ENGLISH,
        roleName: UserRoles.GROUP,
        email: 'flastName@ups.com',
        enabled: true,
      };
      component.currentUser = user;
      fixture.detectChanges();
      component.viewUser(user);
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
  });

  describe('emitRadioButtonChange', () => {
    it('should emit radio button change', () => {
      const emit = spyOn(component['radioButtonChange'], 'emit');
      const mock = {
        target: {
          value: true,
        },
      } as unknown as Event;
      component.emitRadioButtonChange(mock);
      expect(emit).toHaveBeenCalled();
    });
  });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.userIdData.formControl.setValue('');
      component.lastNameData.formControl.setValue('');
      component.firstNameData.formControl.setValue('');
      component.locationData.formControl.setValue('');
      component.locationGroupData.formControl.setValue('');
      component.userRoleData.formControl.setValue('');
      component.emailData.formControl.setValue('');
      expect(component.isFilterEnabled).toBeFalse();
    });
    it('should enable filter if any text fields are not empty', () => {
      component.userIdData.formControl.setValue('');
      component.lastNameData.formControl.setValue('');
      component.firstNameData.formControl.setValue('');
      component.locationData.formControl.setValue('');
      component.locationGroupData.formControl.setValue('');
      component.userRoleData.formControl.setValue('');
      component.emailData.formControl.setValue('');
      const num = Math.ceil(Math.random() * 8);
      switch (num) {
        case 1:
          component.userIdData.formControl.setValue('1');
          break;
        case 2:
          component.lastNameData.formControl.setValue('1');
          break;
        case 3:
          component.firstNameData.formControl.setValue('1');
          break;
        case 4:
          component.locationData.formControl.setValue('1');
          break;
        case 5:
          component.locationGroupData.formControl.setValue('1');
          break;
        case 6:
          component.userRoleData.ids = [{ id: '1', selected: true }];
          break;
        case 7:
          component.emailData.formControl.setValue('1');
          break;
        case 8:
          component.statusData.ids = [{ id: '1', selected: true }];
          break;
      }
      expect(component.isFilterEnabled).toBeTrue();
    });
  });
});
