import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { AddDeliveryStopComponent } from './add-delivery-stop.component';

describe('AddDeliveryStopComponent', () => {
  let component: AddDeliveryStopComponent;
  let fixture: ComponentFixture<AddDeliveryStopComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<AddDeliveryStopComponent>>;
  let mockSummaryService: jasmine.SpyObj<SummaryService>;

  const MOCK_RESPONSE = {
    consigneePostal: '',
    consigneeName: '',
    consigneeAddr1: '',
    consigneePd1: '',
    consigneePd2: '',
    consigneePd3: '',
    consigneeFloorNumber: '',
    consigneeSuiteNumber: '',
    consigneeStreetNumber: '',
    latitude: '',
    longitude: '',
    tracknum: '',
    shipperNumber: '',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddDeliveryStopComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: { date: '2023-10-10', routeId: 'route-123' },
        },
        {
          provide: MatDialogRef<AddDeliveryStopComponent>,
          useValue: jasmine.createSpyObj('MatDialogRef', ['close']),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj('SummaryService', [
            'searchByTrackNum',
          ]),
        },
        CommonUtils,
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddDeliveryStopComponent);
    component = fixture.componentInstance;
    mockDialogRef = TestBed.inject(
      MatDialogRef<AddDeliveryStopComponent>,
    ) as jasmine.SpyObj<MatDialogRef<AddDeliveryStopComponent>>;
    mockSummaryService = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;
    mockSummaryService.searchByTrackNum.and.returnValue(
      of({
        code: 0,
        status: '',
        response: MOCK_RESPONSE,
      }),
    );
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should update text on updateText()', () => {
    const mockEvent = { detail: { value: 'test123' } } as CustomEvent;
    component.updateText(mockEvent);
    expect(component.text).toBe('TEST123');
  });

  it('should clear text on clear()', () => {
    component.text = 'Some text';
    component.clear();
    expect(component.text).toBe('');
  });

  it('should close dialog on onExit()', () => {
    component.onExit();
    expect(mockDialogRef.close).toHaveBeenCalled();
  });

  describe('onLeftClick()', () => {
    it('should toggle showTrackingSearch from false to true', () => {
      component.showTrackingSearch = false;
      component.onLeftClick();
      expect(component.showTrackingSearch).toBeTrue();
    });

    it('should toggle showTrackingSearch from true to false', () => {
      component.showTrackingSearch = true;
      component.onLeftClick();
      expect(component.showTrackingSearch).toBeFalse();
    });
  });

  describe('onRightClick()', () => {
    it('should close dialog with customer search when showTrackingSearch is false', () => {
      component.showTrackingSearch = false;
      component.onRightClick();
      expect(mockDialogRef.close).toHaveBeenCalledWith({
        trackingNumData: null,
        trackNumSearch: false,
        customer: true,
      });
    });

    it('should set hasError to true if searchByTrackNum returns undefined', () => {
      component.showTrackingSearch = true;
      component.text = 'TEST123';
      mockSummaryService.searchByTrackNum.and.returnValue(
        of({
          code: 0,
          status: '',
          response: undefined,
        } as any),
      );
      component.onRightClick();
      expect(component.hasError()).toBeTrue();
    });

    it('should close dialog with trackingNumData if searchByTrackNum returns valid data', () => {
      component.showTrackingSearch = true;
      component.text = 'track456';
      component.onRightClick();
      expect(mockSummaryService.searchByTrackNum).toHaveBeenCalledWith(
        'TRACK456',
      );
      expect(mockDialogRef.close).toHaveBeenCalledWith({
        trackingNumData: MOCK_RESPONSE,
        trackNumSearch: true,
        customer: false,
      });
    });
  });
});
