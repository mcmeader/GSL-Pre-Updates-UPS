import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { STOP_TYPE } from 'src/app/core/enums/operations.enum';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { NewPackageDetailsComponent } from './new-package-details.component';

describe('NewPackageDetailsComponent', () => {
  let component: NewPackageDetailsComponent;
  let fixture: ComponentFixture<NewPackageDetailsComponent>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewPackageDetailsComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'autoCapitalize',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewPackageDetailsComponent);
    component = fixture.componentInstance;

    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;

    component.rowForm = new FormGroup({
      trackingNumber: new FormControl('', Validators.required),
      shipperAccount: new FormControl(''),
      cod: new FormControl(''),
    });

    component.index = 0;
    component.stopType = STOP_TYPE.PICKUP;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('checkTrackingNumber', () => {
    it('should push tracking number to trackingNumberList', () => {
      component.rowForm.get('trackingNumber')?.setValue('ABC123');

      component.checkTrackingNumber({});
      expect(component.trackingNumberList).toEqual(['ABC123']);
    });

    it('should auto-set shipperAccount if tracking number starts with "1Z"', () => {
      component.rowForm.get('trackingNumber')?.setValue('1Z999999ABC');

      component.checkTrackingNumber({});

      expect(component.rowForm.get('shipperAccount')?.value).toBe('999999');
    });

    it('should NOT set shipperAccount if tracking number does not start with "1Z"', () => {
      component.rowForm.get('trackingNumber')?.setValue('AB12345678');

      component.checkTrackingNumber({});
      expect(component.rowForm.get('shipperAccount')?.value).toBe('');
    });
  });

  describe('addClick', () => {
    it('should emit addEvent with trackingNumberList', () => {
      const spy = spyOn(component.addEvent, 'emit');

      component.trackingNumberList = ['TN1', 'TN2'];
      component.addClick();

      expect(spy).toHaveBeenCalledWith(['TN1', 'TN2']);
    });
  });

  describe('removeClick', () => {
    it('should emit removeEvent', () => {
      const spy = spyOn(component.removeEvent, 'emit');
      component.removeClick();

      expect(spy).toHaveBeenCalled();
    });
  });

  describe('keyboardPress', () => {
    it('should call checkTrackingNumber and emit addEvent on Enter when valid', () => {
      const checkSpy = spyOn(
        component,
        'checkTrackingNumber',
      ).and.callThrough();
      const addSpy = spyOn(component.addEvent, 'emit');

      component.rowForm.get('trackingNumber')?.setValue('12345');

      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      component.keyboardPress(event);

      expect(checkSpy).toHaveBeenCalled();
      expect(addSpy).toHaveBeenCalled();
    });

    it('should call removeClick on Delete when valid', () => {
      const removeSpy = spyOn(component, 'removeClick');

      component.rowForm.get('trackingNumber')?.setValue('12345');

      const event = new KeyboardEvent('keydown', { key: 'Delete' });
      component.keyboardPress(event);

      expect(removeSpy).toHaveBeenCalled();
    });
  });

  describe('hasCodValidator', () => {
    it('should return true when cod control has required validator', () => {
      component.rowForm.get('cod')?.addValidators(Validators.required);
      component.rowForm.get('cod')?.updateValueAndValidity();

      expect(component.hasCodValidator).toBeTrue();
    });

    it('should return false when cod control does not have required validator', () => {
      expect(component.hasCodValidator).toBeFalse();
    });
  });
});
