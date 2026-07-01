import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs/internal/observable/of';
import { ExceptionsBuildingScanBody } from 'src/app/core/models/exceptions/exceptions-building-scan.model';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '../../shared/modal/warning-modal/warning-modal.component';
import { BuildingScanComponent } from './building-scan.component';
import {
  BUILDING_SCAN_LABEL,
  MOCK_TABLE_DATA,
  ScanTypes,
} from './building-scan.constants';

describe('BuildingScanComponent', () => {
  let component: BuildingScanComponent;
  let fixture: ComponentFixture<BuildingScanComponent>;
  let mockExceptionService: jasmine.SpyObj<ExceptionsService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let mockUserService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BuildingScanComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: ExceptionsService,
          useValue: jasmine.createSpyObj(ExceptionsService, [
            'createBuildingScan',
            'getRecentScans',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'getFormattedDate',
            'openWarningModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuildingScanComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    component.addBuildingScanForm = TestBed.inject(FormBuilder).group({});

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    mockExceptionService = TestBed.inject(
      ExceptionsService,
    ) as jasmine.SpyObj<ExceptionsService>;

    mockExceptionService.createBuildingScan.and.returnValue(
      of({} as ExceptionsBuildingScanBody),
    );
    mockExceptionService.getRecentScans.and.returnValue(
      of({ response: { recentBuildingScans: [...MOCK_TABLE_DATA] } }),
    );

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    commonUtilSpy.getFormattedDate.and.callThrough();
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<WarningModalComponent, unknown>);

    mockUserService = TestBed.inject(
      UserService,
    ) as jasmine.SpyObj<UserService>;

    mockUserService.getCurrentUser$.and.returnValue(of(MOCK_USER));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should check table data source length', () => {
      expect(component.dataSource.data.length).toBe(MOCK_TABLE_DATA.length);
    });

    it('should initialize form', () => {
      component.ngOnInit();
      expect(component.addBuildingScanForm).toBeTruthy();
    });

    it('should call value changes and enable field', () => {
      const spy = spyOn(component, 'enableDisableFormControl');
      const scanTypeControl =
        component.addBuildingScanForm['controls']['scanType'];
      scanTypeControl.setValue(ScanTypes.DRIVER_LOAD);
      component.ngOnInit();
      expect(spy).toHaveBeenCalled();
    });

    it('should call value changes and enable futureDate field', () => {
      const spy = spyOn(component, 'enableDisableFormControl');
      const scanTypeControl =
        component.addBuildingScanForm['controls']['scanType'];
      scanTypeControl.setValue(ScanTypes.FUTURE_DAY);
      component.ngOnInit();
      expect(component.maxDate.getDate()).toEqual(component.max60Day.getDate());
      expect(spy).toHaveBeenCalled();
    });

    it('should update futureDate and minFutureDate when FUTURE_DAY and loadDate changes', () => {
      component.ngOnInit(); // ✅ Initialize first

      const selectedLoadDate = new Date();

      const expectedMinFutureDate = new Date(selectedLoadDate);
      expectedMinFutureDate.setDate(expectedMinFutureDate.getDate() + 1);

      const expectedMaxFutureDate = new Date(selectedLoadDate);
      expectedMaxFutureDate.setDate(expectedMaxFutureDate.getDate() + 20);

      const scanTypeControl = component.addBuildingScanForm.get('scanType');
      const loadDateControl = component.addBuildingScanForm.get('loadDate');

      scanTypeControl?.setValue(ScanTypes.FUTURE_DAY);
      loadDateControl?.setValue(selectedLoadDate);

      expect(component.minFutureDate.getDate()).toEqual(
        expectedMinFutureDate.getDate(),
      );

      expect(component.futureDate.getDate()).toEqual(
        expectedMaxFutureDate.getDate(),
      );
    });
  });

  describe('clearForm', () => {
    it('should clear form', () => {
      spyOn(component.addBuildingScanForm, 'reset');
      component.clearForm();
      expect(component.addBuildingScanForm.reset).toHaveBeenCalled();
    });
  });

  describe('openWarningDialog', () => {
    it('should open warning modal with correct data', () => {
      component.openWarningDialog();
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: BUILDING_SCAN_LABEL.MODAL.HEADER,
        body: BUILDING_SCAN_LABEL.MODAL.BODY,
      });
    });
  });

  describe('submitBuildingScan', () => {
    it('should submit form data and display success banner when succeeds', () => {
      component.addBuildingScanForm
        .get('trackingNumber')
        ?.setValue('1Z1271220312349021');
      component.submitBuildingScan();
      expect(mockExceptionService.createBuildingScan).toHaveBeenCalled();
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_SUCCESS,
      );
    });
  });

  describe('updateScanType', () => {
    it('should reset field when scan type changed to DESTINATION', () => {
      const spyClearField = spyOn(component, 'clearExistingFields');
      component.addBuildingScanForm
        .get('scanType')
        ?.setValue(component.scanTypes.DESTINATION);
      component.updateScanType();
      expect(spyClearField).toHaveBeenCalled();
    });
    it('should reset field when scan type changed to DRIVER_LOAD', () => {
      const spyClearField = spyOn(component, 'clearExistingFields');
      component.addBuildingScanForm
        .get('scanType')
        ?.setValue(component.scanTypes.DRIVER_LOAD);
      component.updateScanType();
      expect(spyClearField).toHaveBeenCalled();
    });
    it('should reset field when scan type changed to FUTURE_DAY', () => {
      const spyClearField = spyOn(component, 'clearExistingFields');
      component.addBuildingScanForm
        .get('scanType')
        ?.setValue(component.scanTypes.FUTURE_DAY);
      component.updateScanType();
      expect(spyClearField).toHaveBeenCalled();
    });
  });
  describe('clearExistingFields', () => {
    it('should clear field when method is executed', () => {
      const loopControl = component.addBuildingScanForm.get('loop');
      component['clearExistingFields']();
      expect(loopControl?.value).toBeNull();
    });
  });

  describe('trimTrackingInput', () => {
    it('should trim and uppercase tracking number value', () => {
      component.addBuildingScanForm
        .get('trackingNumber')
        ?.setValue(' 1z1271220312349021 ');

      component.trimTrackingInput();

      expect(component.addBuildingScanForm.get('trackingNumber')?.value).toBe(
        '1Z1271220312349021',
      );
    });

    it('should return safely when tracking number is null', () => {
      component.addBuildingScanForm.get('trackingNumber')?.setValue(null);

      expect(() => component.trimTrackingInput()).not.toThrow();
    });
  });
});
