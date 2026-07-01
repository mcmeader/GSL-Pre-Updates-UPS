import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { AvailabilityCardComponent } from './availability-card.component';

describe('AvailabilityCardComponent', () => {
  let component: AvailabilityCardComponent;
  let fixture: ComponentFixture<AvailabilityCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(AvailabilityCardComponent);
    component = fixture.componentInstance;
    component.cardData = {
      availableDays: [
        [
          {
            status: '',
            times: { start: '', end: '' },
            effectiveDate: '',
          },
          {
            status: '',
            times: { start: '', end: '' },
            effectiveDate: '',
          },
        ],
      ],
      closeDays: [{ start: '', end: '' }],
    };

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should create availabiltiy without close day', () => {
      component.cardData = {
        availableDays: [
          [
            {
              status: '',
              times: { start: '', end: '' },
              effectiveDate: '',
            },
            {
              status: '',
              times: { start: '', end: '' },
              effectiveDate: '',
            },
          ],
        ],
        closeDays: [],
      };
      component.ngOnInit();
      expect(component.expandedCloseDays).toContain({ start: '', end: '' });
    });
  });
});
