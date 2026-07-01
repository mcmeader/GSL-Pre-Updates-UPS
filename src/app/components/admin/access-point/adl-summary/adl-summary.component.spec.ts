import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MOCK_ADL_SUMMARY_CONSTS } from '../access-point.test.constants';
import { AdlSummaryComponent } from './adl-summary.component';

describe('AdlSummaryComponent', () => {
  let component: AdlSummaryComponent;
  let fixture: ComponentFixture<AdlSummaryComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<AdlSummaryComponent>,
    ['close'],
  );

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdlSummaryComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: MOCK_ADL_SUMMARY_CONSTS[0] },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdlSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should format contact card data', () => {
      const expectedFirstCard = [
        ['access point 1', '24778746', '774-847-4847'],
        ['1 123 Main Street st. ', 'CHARLOTTETOWN', 'ON', '12322', 'US'],
        ['110.000 , 110.000', '1.000000'],
      ];
      component.contactCardData = [];
      component.availabilityCardData = {
        availableDays: [
          [
            {
              status: '',
              times: { start: '', end: '' },
              effectiveDate: '',
            },
          ],
        ],
        closeDays: [{ start: '', end: '' }],
      };
      component.indicatorCardData = [];
      component.ngOnInit();
      expect(component.contactCardData).toEqual(expectedFirstCard);
      expect(component.availabilityCardData).toEqual(
        MOCK_ADL_SUMMARY_CONSTS[0].secondCardData,
      );
      expect(component.indicatorCardData).toEqual(
        MOCK_ADL_SUMMARY_CONSTS[0].thirdCardData,
      );
    });
  });

  describe('clickExit', () => {
    it('should close the modal when clicking exit', () => {
      component.clickExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
