import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { FormBuilder, FormGroup, NgForm, NgModel } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { LocationValues } from '../../route-admin.enum';
import { AddRouteIdoComponent } from './add-route-ido.component';
import { FORM_CONTROL_DATA } from './add-route-ido.constants';

describe('AddRouteIdoComponent', () => {
  let component: AddRouteIdoComponent;
  let fixture: ComponentFixture<AddRouteIdoComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let locationSpy: jasmine.SpyObj<LocationService>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<AddRouteIdoComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddRouteIdoComponent, NgForm, NgModel],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'latLongValidator',
            'openExitModal',
          ]),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'closeAll']),
        },
        {
          provide: MatDialogRef<AddRouteIdoComponent>,
          useValue: jasmine.createSpyObj(MatDialogRef<AddRouteIdoComponent>, [
            'close',
            'afterClosed',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddRouteIdoComponent);
    component = fixture.componentInstance;

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: 'accept' }),
    } as MatDialogRef<typeof component>);

    dialogRefSpy = TestBed.inject(
      MatDialogRef<AddRouteIdoComponent>,
    ) as jasmine.SpyObj<MatDialogRef<AddRouteIdoComponent>>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    locationSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    // Provide minimal form controls for testing
    component.addRouteForm = new FormBuilder().group({
      [FORM_CONTROL_DATA.LOCATION_START_END.formControlName]: ['Facility'],
      [FORM_CONTROL_DATA.BREAK.formControlName]: [true],
      [FORM_CONTROL_DATA.BREAK_START.formControlName]: ['08:00'],
      [FORM_CONTROL_DATA.BREAK_END.formControlName]: ['09:00'],
      [FORM_CONTROL_DATA.DURATION.formControlName]: ['60'],
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('isFacility', () => {
    it('should return true when LOCATION_START_END is Facility', () => {
      component.addRouteForm
        .get(FORM_CONTROL_DATA.LOCATION_START_END.formControlName)
        ?.setValue(LocationValues.Facility);
      expect(component.isFacilityValue).toBeTrue();
    });

    it('should return false when LOCATION_START_END is Other', () => {
      component.addRouteForm
        .get(FORM_CONTROL_DATA.LOCATION_START_END.formControlName)
        ?.setValue(LocationValues.Other);
      expect(component.isFacilityValue).toBeFalse();
    });
  });

  describe('onSubmit', () => {
    it('should close the current modal', () => {
      component.onSubmit();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('onClose', () => {
    it('should call openExitModal', () => {
      component.isEdit = false;
      component.addRouteForm = new FormGroup({});
      component.onClose();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('onBreakSelectChange', () => {
    it('should add break fields when hasBreak is true', () => {
      component.addRouteForm.removeControl(
        FORM_CONTROL_DATA.BREAK_START.formControlName,
      );
      component.addRouteForm.removeControl(
        FORM_CONTROL_DATA.BREAK_END.formControlName,
      );
      component.addRouteForm.removeControl(
        FORM_CONTROL_DATA.DURATION.formControlName,
      );

      component.addRouteForm
        .get(FORM_CONTROL_DATA.BREAK.formControlName)
        ?.setValue(true);
      component.onBreakSelectChange();

      expect(
        component.addRouteForm.get(
          FORM_CONTROL_DATA.BREAK_START.formControlName,
        ),
      ).toBeTruthy();
      expect(
        component.addRouteForm.get(FORM_CONTROL_DATA.BREAK_END.formControlName),
      ).toBeTruthy();
      expect(
        component.addRouteForm.get(FORM_CONTROL_DATA.DURATION.formControlName),
      ).toBeTruthy();
    });

    it('should remove break fields when hasBreak is false', () => {
      component.addRouteForm
        .get(FORM_CONTROL_DATA.BREAK.formControlName)
        ?.setValue(false);
      component.onBreakSelectChange();

      expect(
        component.addRouteForm.get(
          FORM_CONTROL_DATA.BREAK_START.formControlName,
        ),
      ).toBeFalsy();
      expect(
        component.addRouteForm.get(FORM_CONTROL_DATA.BREAK_END.formControlName),
      ).toBeFalsy();
      expect(
        component.addRouteForm.get(FORM_CONTROL_DATA.DURATION.formControlName),
      ).toBeFalsy();
    });
  });

  describe('getCurrentLocation', () => {
    it('should call locationService.getCurrentLocation$ and set currLocation', fakeAsync(() => {
      component.getCurrentLocation();
      tick();

      expect(component.currLocation).toEqual(MOCK_LOCATION_PROFILE);
    }));
  });

  describe('dataChanged', () => {
    it('should mark form as dirty', () => {
      spyOn(component.addRouteForm, 'markAsDirty');
      component.dataChanged();
      expect(component.addRouteForm.markAsDirty).toHaveBeenCalled();
    });
  });

  describe('updateLocation', () => {
    it('should reset fields when location is Other', () => {
      component.addRouteForm
        .get(FORM_CONTROL_DATA.LOCATION_START_END.formControlName)
        ?.setValue(LocationValues.Other);
      component.updateLocation();

      expect(
        component.addRouteForm.get(
          FORM_CONTROL_DATA.ADDRESS_START_END.formControlName,
        )?.value,
      ).toBeNull();
      expect(
        component.addRouteForm.get(
          FORM_CONTROL_DATA.LAT_START_END.formControlName,
        )?.value,
      ).toBeNull();
      expect(
        component.addRouteForm.get(
          FORM_CONTROL_DATA.LONG_START_END.formControlName,
        )?.value,
      ).toBeNull();
      expect(component.isAddressFieldsReadOnly).toBeFalse();
    });

    it('should keep address read-only for Facility when not editing', () => {
      component.isEdit = false;
      component.addRouteForm
        .get(FORM_CONTROL_DATA.LOCATION_START_END.formControlName)
        ?.setValue(LocationValues.Facility);
      component.updateLocation();
      expect(component.isAddressFieldsReadOnly).toBeTrue();
    });
  });
});
