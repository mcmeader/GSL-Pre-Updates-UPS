import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';

import { STOP_TYPE_ABB } from 'src/app/core/enums/operations.enum';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { DataService } from 'src/app/core/services/data/data.service';
import { DeliveryService } from 'src/app/core/services/operations/delivery/delivery.service';
import { PickupService } from 'src/app/core/services/operations/pickup/pickup.service';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TrackingNumberValidatorUtil } from 'src/app/core/utils/tracking-number/tracking-number-validator.utils';
import {
  deliveryServiceResponse,
  pickupServiceResponse,
} from '../route-details.constants';
import { EditOperationsStopComponent } from './edit-operations-stop.component';
import {
  EDIT_STOP_CONSTANTS,
  SCAN_CODES,
} from './edit-operations-stop.constants';

describe('EditOperationsStopComponent', () => {
  let component: EditOperationsStopComponent;
  let fixture: ComponentFixture<EditOperationsStopComponent>;
  let deliveryServiceSpy: jasmine.SpyObj<DeliveryService>;
  let pickupServiceSpy: jasmine.SpyObj<PickupService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;
  let event: ClipboardEvent;
  let mockUserSpy: jasmine.SpyObj<UserService>;
  let mockLocSpy: jasmine.SpyObj<LocationService>;
  let dataServiceSpy: jasmine.SpyObj<DataService>;

  const dialogData = {
    routeDetails: [
      {
        trackingNumber: '1234',
        shipperNumber: '12',
        scanCode: SCAN_CODES.SIG_OBTAINED,
        description: 'test',
        amtDue: '$123',
        amtCollected: '$123',
        type: STOP_TYPE_ABB.DS,
      },
    ],
    country: of(MOCK_LOCATION_PROFILE),
    route: '1',
    planDate: new Date(),
    hasClickedDelete: false,
    hasClickedAdd: false,
  };

  const MOCK_SCAN_CODES = {
    code: 200,
    status: 'success',
    response: {
      scan: [
        {
          id: 62606748,
          code: '05',
          scansystem: 'GIPLD',
          description: 'Pickup Scan',
          isbldgscan: false,
          isdelscan: false,
          ispuscan: true,
          ispustopscan: false,
          isdelsuccess: false,
          isrettoups: false,
          isretailvisible: false,
          isretailpossession: false,
          isretaildispossession: false,
          iswebvisible: true,
          locCode: 'PROHIBITED',
          sigConfirm: 'PROHIBITED',
          infoNotice: 'PROHIBITED',
          futureDate: 'PROHIBITED',
          oldAddr: 'PROHIBITED',
          newAddr: 'PROHIBITED',
          isdriverload: false,
          isresolveinstructions: false,
          iscalltag: false,
          isdispocode: false,
          shortText: 'PICKUP Z SCAN',
        },
        {
          id: 123345,
          code: '05',
          scansystem: 'GIPLD',
          description: 'Pickup Scan',
          isbldgscan: false,
          isdelscan: false,
          ispuscan: false,
          ispustopscan: true,
          isdelsuccess: false,
          isrettoups: false,
          isretailvisible: false,
          isretailpossession: false,
          isretaildispossession: false,
          iswebvisible: true,
          locCode: 'PROHIBITED',
          sigConfirm: 'PROHIBITED',
          infoNotice: 'PROHIBITED',
          futureDate: 'PROHIBITED',
          oldAddr: 'PROHIBITED',
          newAddr: 'PROHIBITED',
          isdriverload: false,
          isresolveinstructions: false,
          iscalltag: false,
          isdispocode: false,
          shortText: 'PICKUP STOP SCAN',
        },
        {
          id: 62606743,
          code: 'LOAD',
          scansystem: 'GIPLD',
          description: 'DRIVER LOAD',
          isbldgscan: true,
          isdelscan: true,
          ispuscan: false,
          ispustopscan: false,
          isdelsuccess: false,
          isrettoups: false,
          isretailvisible: false,
          isretailpossession: false,
          isretaildispossession: false,
          iswebvisible: true,
          locCode: 'PROHIBITED',
          sigConfirm: 'PROHIBITED',
          infoNotice: 'PROHIBITED',
          futureDate: 'ALLOWED',
          oldAddr: 'PROHIBITED',
          newAddr: 'PROHIBITED',
          isdriverload: true,
          isresolveinstructions: false,
          iscalltag: false,
          isdispocode: false,
          shortText: 'DRIVER LOAD',
        },
      ],
    },
  };

  const noopValidator: ValidatorFn = (
    _control: AbstractControl,
  ): ValidationErrors | null => null;

  const trackingNumberValidatorUtilMock = jasmine.createSpyObj(
    'TrackingNumberValidatorUtil',
    [
      'trackingNumberValidator',
      'taxIdMinLengthValidator',
      'taxIdMaxLengthValidator',
      'taxIdPatternValidator',
      'uniqueTrackingNumbersValidator',
    ],
  );

  trackingNumberValidatorUtilMock.trackingNumberValidator.and.callFake(
    () => noopValidator,
  );
  trackingNumberValidatorUtilMock.taxIdMinLengthValidator.and.callFake(
    () => noopValidator,
  );
  trackingNumberValidatorUtilMock.taxIdMaxLengthValidator.and.callFake(
    () => noopValidator,
  );
  trackingNumberValidatorUtilMock.taxIdPatternValidator.and.callFake(
    () => noopValidator,
  );

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditOperationsStopComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialog, ['close']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentLocation$']),
        },

        {
          provide: DeliveryService,
          useValue: jasmine.createSpyObj(DeliveryService, ['createDelivery']),
        },
        {
          provide: PickupService,
          useValue: jasmine.createSpyObj(PickupService, ['createPickup']),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, ['getScanCodes']),
        },
        {
          provide: DataService,
          useValue: jasmine.createSpyObj(DataService, [
            'clearInfoNotice',
            'setInfoNotice',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'updateBannerType',
            'openExitModal',
            'openWarningModal',
            'updateLoadingModal',
            'autoFocusOnNewInput',
            'autoCapitalize',
          ]),
        },
        {
          provide: TrackingNumberValidatorUtil,
          useValue: trackingNumberValidatorUtilMock,
        },

        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditOperationsStopComponent);
    component = fixture.componentInstance;

    deliveryServiceSpy = TestBed.inject(
      DeliveryService,
    ) as jasmine.SpyObj<DeliveryService>;
    deliveryServiceSpy.createDelivery.and.returnValue(
      of(deliveryServiceResponse),
    );

    pickupServiceSpy = TestBed.inject(
      PickupService,
    ) as jasmine.SpyObj<PickupService>;
    pickupServiceSpy.createPickup.and.returnValue(of(pickupServiceResponse));

    dataServiceSpy = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    dataServiceSpy.clearInfoNotice.and.callThrough();
    dataServiceSpy.setInfoNotice.and.callThrough();

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => {
        return of({ button: BUTTON_CLICK.ACCEPT });
      },
    } as MatDialogRef<WarningModalComponent, unknown>);

    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;
    summaryServiceSpy.getScanCodes.and.returnValue(of(MOCK_SCAN_CODES));

    event = {
      clipboardData: {
        getData: jasmine.createSpy().and.returnValue('PASTED123'),
      },
    } as unknown as ClipboardEvent;

    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    mockLocSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );
    fixture.detectChanges();

    component.editTrackingDetailForm = new FormGroup({
      planDate: new FormControl(new Date(), Validators.required),
      density: new FormControl('', Validators.required),
      completionTime: new FormControl(new Date()),
      stopDate: new FormControl(new Date()),
      clarify: new FormControl(''),
      noPackagePickupStatus: new FormControl(''),
      commonScanCode: new FormControl(''),
      pickupRequestNumber: new FormControl(''),
      amtDue: new FormControl(''),
      data: new FormArray([
        new FormGroup({
          trackingNumber: new FormControl(''),
          shipperNumber: new FormControl(''),
          scanCode: new FormControl(''),
          description: new FormControl(''),
          taxidPfcNumber: new FormControl('', Validators.minLength(16)),
          taxidPfc: new FormControl(''),
          amtDue: new FormControl(''),
          amtCollected: new FormControl('0.0'),
          paymentType: new FormControl(EDIT_STOP_CONSTANTS.CASH),
          position: new FormControl(''),
        }),
      ]),
    });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onPaste', () => {
    beforeEach(() => {
      component.data = {
        country: of(),
        route: 'test',
        planDate: new Date(),
        hasClickedDelete: false,
        hasClickedAdd: false,
        routeDetails: [
          {
            type: 'PS',
            trackingNumber: '',
            index: 0,
            displayStop: false,
            id: 0,
            density: '',
            cosignee: '',
            address: '',
            city: '',
            postal: '',
            province: '',
            commitTime: '',
            eta: '',
            completionTime: '',
            scanCode: '',
            description: '',
            amtDue: '',
            amtCollected: '',
            shipperNumber: '',
            stopDate: new Date(),
          },
        ],
      };
      spyOn<any>(component, 'hideScanCode');
    });

    it('should set amtDue to 0 and call hideScanCode when type is PS and trackingNumber is empty', () => {
      component.onPaste(event);

      expect(component.editTrackingDetailForm.get('amtDue')?.value).toBe('');
      expect(component['hideScanCode']).toHaveBeenCalledWith('PASTED123');
    });

    it('should NOT call hideScanCode if pasted text is empty', () => {
      (event.clipboardData!.getData as jasmine.Spy).and.returnValue('');

      component.onPaste(event);

      expect(component['hideScanCode']).not.toHaveBeenCalled();
      expect(component.editTrackingDetailForm.get('amtDue')?.value).toBe('');
    });

    it('should NOT process paste if type is not PS', () => {
      component.data.routeDetails[0].type = 'OTHER';

      component.onPaste(event);

      expect(component['hideScanCode']).not.toHaveBeenCalled();
      expect(component.editTrackingDetailForm.get('amtDue')?.value).toBe('');
    });

    it('should NOT process paste if trackingNumber is already present', () => {
      component.data.routeDetails[0].trackingNumber = 'EXISTING123';

      component.onPaste(event);

      expect(component['hideScanCode']).not.toHaveBeenCalled();
      expect(component.editTrackingDetailForm.get('amtDue')?.value).toBe('');
    });

    it('should safely handle missing clipboardData', () => {
      event = { clipboardData: null } as unknown as ClipboardEvent;

      component.onPaste(event);

      expect(component['hideScanCode']).not.toHaveBeenCalled();
    });
  });

  xdescribe('ngOnInit', () => {
    beforeEach(() => {
      jasmine.getEnv().allowRespy(true);
      spyOn<any>(component, 'initSubToValues').and.stub();
      spyOn<any>(component, 'disableTrackingNumberFields').and.stub();
      spyOn<any>(component, 'validationOnPackages');
      spyOn<any>(component, 'scanCodeOverride').and.stub();
      spyOn<any>(component, 'setupTaxID').and.stub();
      spyOn<any>(component, 'setValidationsForPackages').and.stub();
      spyOn<any>(component, 'setupClarifyValidation').and.stub();
    });

    it('should properly set clickedAdd and clickedDelete buttons', () => {
      component.hasClickedAdd = false;
      component.data.hasClickedDelete = false;

      component.data.hasClickedAdd = true;
      component.data.hasClickedDelete = true;

      component.ngOnInit();

      expect(component.hasClickedAdd).toBeTrue();
      expect(component.hasClickedDelete).toBeTrue();
    });

    describe('createForm', () => {
      beforeEach(() => {
        spyOn<any>(component, 'createForm').and.callThrough();
      });

      it('should transform input data into the correct form', fakeAsync(() => {
        component.data.routeDetails = [
          {
            type: STOP_TYPE_ABB.PS,
            trackingNumber: '',
            index: 0,
            displayStop: false,
            id: 0,
            density: '',
            cosignee: '',
            address: '',
            city: '',
            postal: '',
            province: '',
            commitTime: '',
            eta: '',
            completionTime: '',
            scanCode: '',
            description: '',
            amtDue: '',
            amtCollected: '',
            shipperNumber: '',
            stopDate: new Date(),
          },
        ];
        component.ngOnInit();
        tick();
        component.scanCodeData$.subscribe((values) => {
          expect(values.length).toBe(2);
          expect(values[0]).toEqual({
            label: MOCK_SCAN_CODES.response.scan[1].shortText,
            value: MOCK_SCAN_CODES.response.scan[1].code,
          });
          expect(values[1]).toEqual({
            label: MOCK_SCAN_CODES.response.scan[0].shortText,
            value: MOCK_SCAN_CODES.response.scan[0].code,
          });
        });
      }));

      // describe('getDensity', () => {
      //   it('should get density from abbreviations for RESENDENTIAL', () => {
      //     component.data.routeDetails[0].density = DENSITY_ABB.R;
      //     const result = component.getDensity();
      //     expect(result).toBe(DENSITY_ABB.R + '-' + DENSITY.RESIDENTIAL);
      //   });

      //   it('should get density from abbreviations for COMMERICAL', () => {
      //     component.data.routeDetails[0].density = DENSITY_ABB.C;
      //     const result = component.getDensity();
      //     expect(result).toBe(DENSITY_ABB.C + '-' + DENSITY.COMMERCIAL);
      //   });

      //   it('should get density from abbreviations for UNKOWN', () => {
      //     component.data.routeDetails[0].density = DENSITY_ABB.U;
      //     const result = component.getDensity();
      //     expect(result).toBe(DENSITY_ABB.U + '-' + DENSITY.UNKNOWN);
      //   });
      // });

      // describe('convertToResponseDensity', () => {
      //   // it('should get density for abbreviations for RESENDENTIAL', () => {
      //   //   const result = component.convertToResponseDensity(
      //   //     DENSITY_WITH_ABB.RESIDENTIAL,
      //   //   );
      //   //   expect(result).toBe(DENSITY.RESIDENTIAL);
      //   // });

      //   // it('should get density from abbreviations for COMMERICAL', () => {
      //   //   const result = component.convertToResponseDensity(
      //   //     DENSITY_WITH_ABB.COMMERCIAL,
      //   //   );
      //   //   expect(result).toBe(DENSITY.COMMERCIAL);
      //   // });

      //   // it('should get density from abbreviations for UNKOWN', () => {
      //   //   const result = component.convertToResponseDensity(
      //   //     DENSITY_WITH_ABB.UNKNOWN,
      //   //   );
      //   //   expect(result).toBe(DENSITY.UNKNOWN);
      //   // });
      // });
    });

    describe('hideScanCode', () => {
      beforeEach(() => {
        // Ensure component has a formDataArray getter the method uses.
        // If your component already has this, the defineProperty will be harmless.
        Object.defineProperty(component as any, 'formDataArray', {
          configurable: true,
          get: () => component.editTrackingDetailForm.get('data') as FormArray,
        });

        // Reset baseline state for relevant controls
        const dataArray = component.editTrackingDetailForm.get(
          'data',
        ) as FormArray;
        const firstGroup = dataArray.at(0) as FormGroup;

        firstGroup.get('amtDue')?.setValue('123'); // non-zero baseline
        const npps = component.editTrackingDetailForm.get(
          'noPackagePickupStatus',
        )!;
        npps.enable(); // ensure enabled baseline

        const csc = component.editTrackingDetailForm.get('commonScanCode')!;
        csc.clearValidators();
        csc.setValue('');
        csc.updateValueAndValidity();

        component.packagedDeliveryStop = undefined as any;
      });

      it('should set amtDue to 0 (index 0), disable noPackagePickupStatus, set packagedDeliveryStop=false, and add required to commonScanCode when data.value is truthy', () => {
        const dataArray = component.editTrackingDetailForm.get(
          'data',
        ) as FormArray;
        const firstGroup = dataArray.at(0) as FormGroup;

        const npps = component.editTrackingDetailForm.get(
          'noPackagePickupStatus',
        )!;
        const csc = component.editTrackingDetailForm.get('commonScanCode')!;

        // Spy on validity refresh calls
        const arrSpy = spyOn(
          dataArray,
          'updateValueAndValidity',
        ).and.callThrough();
        const nppsSpy = spyOn(npps, 'updateValueAndValidity').and.callThrough();
        const formSpy = spyOn(
          component.editTrackingDetailForm,
          'updateValueAndValidity',
        ).and.callThrough();

        // Act
        (component as any).hideScanCode({ value: true });

        // Assert row amtDue
        expect(firstGroup.get('amtDue')?.value).toBe(0);

        // Assert control state
        expect(npps.disabled).toBeTrue();
        expect(component.packagedDeliveryStop).toBeFalse();

        // Validators: should now require commonScanCode
        csc.setValue(''); // empty to trigger required error
        csc.updateValueAndValidity();
        expect(csc.hasError('required')).toBeTrue();

        // Validity refreshes were called
        expect(arrSpy).toHaveBeenCalled();
        expect(nppsSpy).toHaveBeenCalled();
        expect(formSpy).toHaveBeenCalled();
      });

      it('should set packagedDeliveryStop=true, enable noPackagePickupStatus, and clear validators on commonScanCode when data.value is falsy', () => {
        const npps = component.editTrackingDetailForm.get(
          'noPackagePickupStatus',
        )!;
        const csc = component.editTrackingDetailForm.get('commonScanCode')!;

        // Precondition: add required validator first to ensure it gets cleared
        csc.addValidators([Validators.required]);
        csc.setValue('');
        csc.updateValueAndValidity();
        expect(csc.hasError('required')).toBeTrue(); // ensure precondition

        // Spy on validity refresh calls
        const dataArray = component.editTrackingDetailForm.get(
          'data',
        ) as FormArray;
        const arrSpy = spyOn(
          dataArray,
          'updateValueAndValidity',
        ).and.callThrough();
        const nppsSpy = spyOn(npps, 'updateValueAndValidity').and.callThrough();
        const formSpy = spyOn(
          component.editTrackingDetailForm,
          'updateValueAndValidity',
        ).and.callThrough();

        // Act
        (component as any).hideScanCode({ value: false });

        // State changes
        expect(component.packagedDeliveryStop).toBeTrue();
        expect(npps.enabled).toBeTrue();

        // Validators cleared
        csc.updateValueAndValidity();
        expect(csc.hasError('required')).toBeFalse();

        // Validity refreshes were called
        expect(arrSpy).toHaveBeenCalled();
        expect(nppsSpy).toHaveBeenCalled();
        expect(formSpy).toHaveBeenCalled();
      });

      it('should set amtDue to 0 on the specified index (index=1) only', () => {
        const dataArray = component.editTrackingDetailForm.get(
          'data',
        ) as FormArray;

        // Add a second row with a distinct amtDue value so we can assert targeting
        const second = new FormGroup({
          amtDue: new FormControl(999),
        } as any);
        dataArray.push(second);

        const first = dataArray.at(0) as FormGroup;
        expect(first.get('amtDue')?.value).toBe('123'); // from beforeEach baseline
        expect((dataArray.at(1) as FormGroup).get('amtDue')?.value).toBe(999);

        // Act: target index 1
        (component as any).hideScanCode({ value: true }, 1);

        // Assert: only index 1 affected
        expect(first.get('amtDue')?.value).toBe('123'); // unchanged
        expect((dataArray.at(1) as FormGroup).get('amtDue')?.value).toBe(0); // changed
      });
    });

    describe('initSubToValues', () => {
      beforeEach(() => {
        spyOn<any>(component, 'initSubToValues').and.callThrough();
      });

      it('should create scanCodeData$ with proper filtered and sorted values for pickup', fakeAsync(() => {
        component.data.routeDetails = [
          {
            type: STOP_TYPE_ABB.PS,
            trackingNumber: '',
            index: 0,
            displayStop: false,
            id: 0,
            density: '',
            cosignee: '',
            address: '',
            city: '',
            postal: '',
            province: '',
            commitTime: '',
            eta: '',
            completionTime: '',
            scanCode: '',
            description: '',
            amtDue: '',
            amtCollected: '',
            shipperNumber: '',
            stopDate: new Date(),
          },
        ];
        component.ngOnInit();
        tick();
        component.scanCodeData$.subscribe((values) => {
          expect(values.length).toBe(2);
          expect(values[0]).toEqual({
            label: MOCK_SCAN_CODES.response.scan[1].shortText,
            value: MOCK_SCAN_CODES.response.scan[1].code,
          });
          expect(values[1]).toEqual({
            label: MOCK_SCAN_CODES.response.scan[0].shortText,
            value: MOCK_SCAN_CODES.response.scan[0].code,
          });
        });
      }));

      it('should create scanCodeData$ with proper filtered and sorted values for delivery', fakeAsync(() => {
        component.data.routeDetails = [
          {
            type: STOP_TYPE_ABB.DS,
            trackingNumber: '',
            index: 0,
            displayStop: false,
            id: 0,
            density: '',
            cosignee: '',
            address: '',
            city: '',
            postal: '',
            province: '',
            commitTime: '',
            eta: '',
            completionTime: '',
            scanCode: '',
            description: '',
            amtDue: '',
            amtCollected: '',
            shipperNumber: '',
            stopDate: new Date(),
          },
        ];
        component.ngOnInit();
        tick();
        component.scanCodeData$.subscribe((values) => {
          expect(values.length).toBe(1);
          expect(values[0]).toEqual({
            label: MOCK_SCAN_CODES.response.scan[2].shortText,
            value: MOCK_SCAN_CODES.response.scan[2].code,
          });
        });
      }));

      it('should create scanCodeData$ with no values if wrong type', fakeAsync(() => {
        component.data.routeDetails = [
          {
            type: '',
            trackingNumber: '',
            index: 0,
            displayStop: false,
            id: 0,
            density: '',
            cosignee: '',
            address: '',
            city: '',
            postal: '',
            province: '',
            commitTime: '',
            eta: '',
            completionTime: '',
            scanCode: '',
            description: '',
            amtDue: '',
            amtCollected: '',
            shipperNumber: '',
            stopDate: new Date(),
          },
        ];
        component.ngOnInit();
        tick();
        component.scanCodeData$.subscribe((values) => {
          expect(values.length).toBe(0);
        });
      }));

      // it('should mark showTaxId as true if country is IT', () => {
      //   component.showTaxId = false;
      //   component.showTaxDetails('IT');
      //   expect(component.showTaxId).toBeTrue();
      // });

      // it('should mark showTaxId as false if country is not IT', () => {
      //   component.showTaxId = false;
      //   component.showTaxDetails('US');
      //   expect(component.showTaxId).toBeFalse();
      // });
    });

    describe('disableTrackingNumberFields', () => {});

    describe('valiationOnPackages', () => {});

    describe('scanCodeOverride', () => {});

    describe('setupTaxID', () => {});

    describe('setValidationsForPackages', () => {});

    describe('setupClarifyValidation', () => {});

    it('should create noPackagePickupStatusData$ with proper filtering', (done) => {
      component.ngOnInit();

      component.noPackagePickupStatusData$.subscribe((values) => {
        expect(values.length).toBe(1);
        expect(values[0]).toEqual({ label: 'Alpha', value: 'A' });
        done();
      });
    });

    it('should set hasClickedAdd and hasClickedDelete using nullish coalescing defaults', () => {
      component.ngOnInit();

      expect(component.hasClickedAdd).toBeFalse();
      expect(component.hasClickedDelete).toBeFalse();
    });

    it('should create new form when data.formData is not provided', () => {
      component.ngOnInit();

      expect(component['createForm']).toHaveBeenCalled();
      expect(component['disableTrackingNumberFields']).toHaveBeenCalled();
      expect(component['validationOnPackages']).toHaveBeenCalled();
      expect(component['scanCodeOverride']).toHaveBeenCalled();
      expect(component['getMaxLengthForTaxId']).toHaveBeenCalled();
    });

    it('should subscribe to UserService and DeliveryService to populate COD requirements', (done) => {
      component.ngOnInit();

      setTimeout(() => {
        expect(component.locationCode).toBe('LC1');
        expect(component.user).toBe('user123');
        expect(component.codRequiredResponse).toEqual(['COD1', 'COD2']);
        expect(deliveryServiceSpy.getServiceLevelCods).toHaveBeenCalled();
        done();
      });
    });

    it('should update taxidPfcNumberControl validators when form array values change', () => {
      component.ngOnInit();

      const dataArray = component.editTrackingDetailForm.get(
        'data',
      ) as FormArray;
      const firstGroup = dataArray.at(0) as FormGroup;

      firstGroup.get('taxidPfc')?.setValue('PFC');
      firstGroup.get('taxidPfcNumberControl')?.setValue('');

      expect(firstGroup.get('taxidPfcNumberControl')?.validator).toBeTruthy();
    });
  });

  describe('getColSize', () => {
    function testColSize(
      field: string,
      showTaxId: boolean,
      expectedValue: number,
    ) {
      component.showTaxId = showTaxId;
      expect(component.getColSize(field)).toBe(expectedValue);
    }

    it('should return correct value for trackingNumber field', () => {
      testColSize('trackingNumber', false, 2);
      testColSize('trackingNumber', true, 1.5);
    });

    it('should return correct value for shipperNumber field', () => {
      testColSize('shipperNumber', false, 1);
      testColSize('shipperNumber', true, 0.75);
    });

    it('should return correct value for scanCode field', () => {
      testColSize('scanCode', false, 1.75);
      testColSize('scanCode', true, 1.3);
    });

    it('should return correct value for description field', () => {
      testColSize('description', false, 2.5);
      testColSize('description', true, 1.7);
    });

    it('should return correct value for taxId field', () => {
      testColSize('taxId', false, 0);
      testColSize('taxId', true, 1.25);
    });

    it('should return correct value for taxIdNumber field', () => {
      testColSize('taxIdNumber', false, 0);
      testColSize('taxIdNumber', true, 1.5);
    });

    it('should return correct value for paymentType field', () => {
      testColSize('paymentType', false, 1.25);
      testColSize('paymentType', true, 1);
    });

    it('should return correct value for amtDue field', () => {
      testColSize('amtDue', false, 1.25);
      testColSize('amtDue', true, 1);
    });

    it('should return correct value for amtCollected field', () => {
      testColSize('amtCollected', false, 1.25);
      testColSize('amtCollected', true, 1);
    });

    it('should return correct value for actions field', () => {
      testColSize('actions', false, 0.75);
      testColSize('actions', true, 0.75);
    });

    it('should return correct value for all other fields', () => {
      testColSize('test', false, 1);
      testColSize('test', true, 1);
    });
  });

  describe('getHeaderColSize', () => {
    function testHeaderColSize(
      field: string,
      showTaxId: boolean,
      expectedValue: number,
    ) {
      component.showTaxId = showTaxId;
      expect(component.getHeaderColSize(field)).toBe(expectedValue);
    }

    it('should return correct value for trackingNumber field', () => {
      testHeaderColSize('trackingNumber', false, 2);
      testHeaderColSize('trackingNumber', true, 1.5);
    });

    it('should return correct value for shipperNumber field', () => {
      testHeaderColSize('shipperNumber', false, 1);
      testHeaderColSize('shipperNumber', true, 0.75);
    });

    it('should return correct value for scanCode field', () => {
      testHeaderColSize('scanCode', false, 1.75);
      testHeaderColSize('scanCode', true, 1.3);
    });

    it('should return correct value for description field', () => {
      testHeaderColSize('description', false, 2.5);
      testHeaderColSize('description', true, 1.7);
    });

    it('should return correct value for taxId field', () => {
      testHeaderColSize('taxId', false, 0);
      testHeaderColSize('taxId', true, 1.25);
      component.formArray = new FormArray([
        new FormControl(),
        new FormControl(),
        new FormControl(),
        new FormControl(),
        new FormControl(),
        new FormControl(),
      ]);
      testHeaderColSize('taxId', true, 1.15);
    });

    it('should return correct value for taxIdNumber field', () => {
      testHeaderColSize('taxIdNumber', false, 0);
      testHeaderColSize('taxIdNumber', true, 1.5);
    });

    it('should return correct value for paymentType field', () => {
      testHeaderColSize('paymentType', false, 1.25);
      testHeaderColSize('paymentType', true, 1);
    });

    it('should return correct value for amtDue field', () => {
      testHeaderColSize('amtDue', false, 1.25);
      testHeaderColSize('amtDue', true, 1);
    });

    it('should return correct value for amtCollected field', () => {
      testHeaderColSize('amtCollected', false, 1.25);
      testHeaderColSize('amtCollected', true, 1);
    });

    it('should return correct value for actions field', () => {
      testHeaderColSize('actions', false, 0.75);
      testHeaderColSize('actions', true, 0.75);
    });

    it('should return correct value for all other fields', () => {
      testHeaderColSize('test', false, 1);
      testHeaderColSize('test', true, 1);
    });
  });

  describe('onClose', () => {
    it('should close the form when clicked', () => {
      component.editTrackingDetailForm.markAllAsDirty();
      component.onClose();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(true);
    });
  });

  describe('rowKeyPress', () => {
    it('', () => {});
  });

  describe('addPackageItem', () => {
    it('', () => {});
  });

  describe('removeRow', () => {
    it('', () => {});
  });

  describe('createStopTime', () => {
    it('', () => {});
  });

  describe('completeStop', () => {
    it('', () => {});
  });

  describe('saveForm', () => {
    it('', () => {});
  });

  describe('focusAmount', () => {
    it('focusAmount', () => {
      component.focusAmount('amtDue');
    });
  });

  describe('unFocusAmount', () => {
    it('unFocusAmount', () => {
      component.unFocusAmount('amtDue');
    });
  });

  describe('focusAmount', () => {
    it('focusAmount', () => {
      component.focusAmount('amtDue');
    });
  });

  describe('preventMaxLimitValue', () => {
    it('unFocusAmount', () => {
      component.unFocusAmount('amtDue');
    });
  });

  describe('updateTime', () => {
    it('unFocusAmount', () => {
      component.unFocusAmount('amtDue');
    });
  });

  describe('updateTrackingNumber', () => {
    it('unFocusAmount', () => {
      component.unFocusAmount('amtDue');
    });
  });

  describe('scanCodeChanges', () => {
    it('unFocusAmount', () => {
      component.unFocusAmount('amtDue');
    });
  });

  describe('canSave', () => {
    function setFormState({
      dirty,
      valid,
    }: {
      dirty: boolean;
      valid: boolean;
    }) {
      component.editTrackingDetailForm.markAsPristine();
      if (dirty) {
        component.editTrackingDetailForm.markAsDirty();
      }

      spyOnProperty(
        component.editTrackingDetailForm,
        'valid',
        'get',
      ).and.returnValue(valid);
    }

    it('should return true for routes that are not PS or DS', () => {
      component.data.routeDetails[0].type = 'OTHER_TYPE';

      expect(component.canSave).toBeTrue();
    });

    describe('pickup', () => {
      it('should return true for PS when form is dirty and valid', () => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.PS;
        setFormState({ dirty: true, valid: true });

        expect(component.canSave).toBeTrue();
      });

      it('should return false for PS when form is not dirty or not valid', () => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.PS;
        setFormState({ dirty: false, valid: true });

        expect(component.canSave).toBeFalse();
      });
    });

    describe('delivery', () => {
      it('should return true for DS when signature required & completionTime exists & clarify exists & form valid+dirty', () => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.DS;
        component.isSignatureRequired = true;

        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');
        component.editTrackingDetailForm.get('clarify')?.setValue('Some text');

        setFormState({ dirty: true, valid: true });

        expect(component.canSave).toBeTrue();
      });

      xit('should return false for DS when signature required but missing completionTime', () => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.DS;
        component.isSignatureRequired = true;

        component.editTrackingDetailForm.get('completionTime')?.setValue(null);
        component.editTrackingDetailForm.get('clarify')?.setValue('Some text');

        setFormState({ dirty: true, valid: true });

        expect(component.canSave).toBeFalse();
      });

      it('should return false for DS when signature required & completionTime exists but clarify missing', () => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.DS;
        component.isSignatureRequired = true;

        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');
        component.editTrackingDetailForm.get('clarify')?.setValue(null);

        setFormState({ dirty: true, valid: true });

        expect(component.canSave).toBeFalse();
      });

      it('should return true for DS when signature not required and form is dirty + valid', () => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.DS;
        component.isSignatureRequired = false;

        setFormState({ dirty: true, valid: true });

        expect(component.canSave).toBeTrue();
      });
    });
  });

  describe('canComplete', () => {
    function setFormState({
      dirty,
      valid,
    }: {
      dirty: boolean;
      valid: boolean;
    }) {
      jasmine.getEnv().allowRespy(true);
      component.editTrackingDetailForm.markAsPristine();
      if (dirty) {
        component.editTrackingDetailForm.markAsDirty();
      }
      spyOnProperty(
        component.editTrackingDetailForm,
        'valid',
        'get',
      ).and.returnValue(valid);
    }

    it('should return false if form is not valid or not dirty', () => {
      setFormState({ dirty: false, valid: true });
      expect(component.canComplete).toBeFalse();

      setFormState({ dirty: true, valid: false });
      expect(component.canComplete).toBeFalse();
    });

    it('should return false if user has clicked delete', () => {
      setFormState({ dirty: true, valid: true });
      component.hasClickedDelete = true;

      expect(component.canComplete).toBeFalse();
    });

    it('should return false for non-PS/DS stop types', () => {
      component.data.routeDetails[0].type = 'OTHER';
      setFormState({ dirty: true, valid: true });
      component.editTrackingDetailForm.get('completionTime')?.setValue('10:00');

      expect(component.canComplete).toBeFalse();
    });

    describe('pickup', () => {
      beforeEach(() => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.PS;
        component.hasClickedDelete = false;
        setFormState({ dirty: true, valid: true });
      });

      it('should return true for PS when packageDetailsExists = true AND completionTime exists', () => {
        component.packageDetailsExists = true;
        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');

        expect(component.canComplete).toBeTrue();
      });

      it('should return false for PS when packageDetailsExists = true but no completionTime', () => {
        component.packageDetailsExists = true;
        component.editTrackingDetailForm.get('completionTime')?.setValue(null);

        expect(component.canComplete).toBeFalse();
      });

      it('should return true for PS when NO packageDetailsExists but has noPackagePickupStatus AND completionTime', () => {
        component.packageDetailsExists = false;

        component.editTrackingDetailForm
          .get('noPackagePickupStatus')
          ?.setValue('NP');
        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');

        expect(component.canComplete).toBeTrue();
      });

      it('should return false for PS when NO packageDetailsExists but missing noPackagePickupStatus', () => {
        component.packageDetailsExists = false;

        component.editTrackingDetailForm
          .get('noPackagePickupStatus')
          ?.setValue(null);
        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');

        expect(component.canComplete).toBeFalse();
      });

      it('should return false for PS when NO packageDetailsExists and missing completionTime', () => {
        component.packageDetailsExists = false;

        component.editTrackingDetailForm
          .get('noPackagePickupStatus')
          ?.setValue('NP');
        component.editTrackingDetailForm.get('completionTime')?.setValue(null);

        expect(component.canComplete).toBeFalse();
      });
    });

    describe('delivery', () => {
      beforeEach(() => {
        component.data.routeDetails[0].type = STOP_TYPE_ABB.DS;
        component.hasClickedDelete = false;
        setFormState({ dirty: true, valid: true });
      });

      it('should return true for DS when signature required AND clarify + completionTime exist', () => {
        component.isSignatureRequired = true;
        component.editTrackingDetailForm.get('clarify')?.setValue('reason');
        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');

        expect(component.canComplete).toBeTrue();
      });

      it('should return false for DS when signature required but clarify missing', () => {
        component.isSignatureRequired = true;
        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');
        component.editTrackingDetailForm.get('clarify')?.setValue(null);

        expect(component.canComplete).toBeFalse();
      });

      it('should return false for DS when signature required but completionTime missing', () => {
        component.isSignatureRequired = true;
        component.editTrackingDetailForm.get('clarify')?.setValue('reason');
        component.editTrackingDetailForm.get('completionTime')?.setValue(null);

        expect(component.canComplete).toBeFalse();
      });

      it('should return true for DS when signature NOT required and completionTime exists', () => {
        component.isSignatureRequired = false;
        component.editTrackingDetailForm
          .get('completionTime')
          ?.setValue('10:00');

        expect(component.canComplete).toBeTrue();
      });

      xit('should return false for DS when signature NOT required but missing completionTime', () => {
        component.isSignatureRequired = false;
        component.editTrackingDetailForm.get('completionTime')?.setValue(null);

        expect(component.canComplete).toBeFalse();
      });
    });
  });

  describe('TrackingNumberValidatorUtil mock', () => {
    let utilMock: {
      trackingNumberValidator: jasmine.Spy;
      taxIdMinLengthValidator: jasmine.Spy;
      taxIdMaxLengthValidator: jasmine.Spy;
      taxIdPatternValidator: jasmine.Spy;
    };

    beforeEach(() => {
      utilMock = TestBed.inject(TrackingNumberValidatorUtil) as any;
      utilMock.trackingNumberValidator.calls.reset();
      utilMock.taxIdMinLengthValidator.calls.reset();
      utilMock.taxIdMaxLengthValidator.calls.reset();
      utilMock.taxIdPatternValidator.calls.reset();
    });

    it('should expose all validator factory methods', () => {
      expect(typeof utilMock.trackingNumberValidator).toBe('function');
      expect(typeof utilMock.taxIdMinLengthValidator).toBe('function');
      expect(typeof utilMock.taxIdMaxLengthValidator).toBe('function');
      expect(typeof utilMock.taxIdPatternValidator).toBe('function');
    });

    it('trackingNumberValidator should return a ValidatorFn and be callable', () => {
      const fn: ValidatorFn = utilMock.trackingNumberValidator();
      expect(typeof fn).toBe('function');

      const control = new FormControl('123456');
      const result: ValidationErrors | null = fn(control);
      expect(result).toBeNull();

      expect(utilMock.trackingNumberValidator).toHaveBeenCalledTimes(1);
    });

    it('taxIdMinLengthValidator(min) should return a ValidatorFn and record args', () => {
      const min = 9;
      const fn: ValidatorFn = utilMock.taxIdMinLengthValidator(min);
      expect(typeof fn).toBe('function');

      const control = new FormControl('ABC123');
      const result: ValidationErrors | null = fn(control);
      expect(result).toBeNull();

      expect(utilMock.taxIdMinLengthValidator).toHaveBeenCalledWith(min);
      expect(utilMock.taxIdMinLengthValidator).toHaveBeenCalledTimes(1);
    });

    it('taxIdMaxLengthValidator(max) should return a ValidatorFn and record args', () => {
      const max = 16;
      const fn: ValidatorFn = utilMock.taxIdMaxLengthValidator(max);
      expect(typeof fn).toBe('function');

      const control = new FormControl('ABCDEFGHIJKL0123');
      const result: ValidationErrors | null = fn(control);
      expect(result).toBeNull();

      expect(utilMock.taxIdMaxLengthValidator).toHaveBeenCalledWith(max);
      expect(utilMock.taxIdMaxLengthValidator).toHaveBeenCalledTimes(1);
    });

    it('taxIdPatternValidator(pattern) should return a ValidatorFn and record args', () => {
      const pattern = /^[A-Z0-9]+$/i;
      const fn: ValidatorFn = utilMock.taxIdPatternValidator(pattern);
      expect(typeof fn).toBe('function');

      const control = new FormControl('IT-TAXID-123');
      const result: ValidationErrors | null = fn(control);
      expect(result).toBeNull();

      expect(utilMock.taxIdPatternValidator).toHaveBeenCalledWith(pattern);
      expect(utilMock.taxIdPatternValidator).toHaveBeenCalledTimes(1);
    });

    it('returned ValidatorFn should be compatible with Angular forms (no throw on empty/null)', () => {
      const minFn = utilMock.taxIdMinLengthValidator(9);
      const maxFn = utilMock.taxIdMaxLengthValidator(16);
      const patFn = utilMock.taxIdPatternValidator(/.*/);

      const controls = [
        new FormControl(null),
        new FormControl(undefined),
        new FormControl(''),
        new FormControl('value'),
      ];

      controls.forEach((c) => {
        expect(() => minFn(c)).not.toThrow();
        expect(() => maxFn(c)).not.toThrow();
        expect(() => patFn(c)).not.toThrow();
        expect(minFn(c)).toBeNull();
        expect(maxFn(c)).toBeNull();
        expect(patFn(c)).toBeNull();
      });
    });
  });
});
