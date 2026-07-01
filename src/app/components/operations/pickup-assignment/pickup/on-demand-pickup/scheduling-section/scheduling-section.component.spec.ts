import { DatePipe } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { OnDemandPickup } from 'src/app/core/models/operations/operations-on-demand-pickup.model';
import { MOCK_ONDEMAND_PICKUP_DATA } from '../../pickup.constants';
import { SchedulingSectionComponent } from './scheduling-section.component';

describe('SchedulingSectionComponent', () => {
  let component: SchedulingSectionComponent;
  let fixture: ComponentFixture<SchedulingSectionComponent>;
  let schedulingData: OnDemandPickup;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SchedulingSectionComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [DatePipe],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SchedulingSectionComponent);
    component = fixture.componentInstance;
    component.data = MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup;
    component.form = new FormGroup({
      readyTime: new FormControl(
        MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup.readyTime,
      ),
      commitTime: new FormControl(
        MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup.commitTime,
      ),
      closingTime: new FormControl(
        MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup.closingTime,
      ),
    });

    schedulingData = {
      readyTime: MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup.readyTime,
      commitTime: MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup.commitTime,
      closingTime:
        MOCK_ONDEMAND_PICKUP_DATA.response.onDemandPickup.closingTime,
    } as OnDemandPickup;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set up the form', () => {
      component.ngOnInit();
      expect(component.form.value).toEqual(schedulingData);
    });

    describe('convertDates', () => {
      it('should convert dates for specific format', () => {
        component.convertDates();
        expect(component.convertedOrderDate).toBe('2023-07-25');
        expect(component.convertedServiceDate).toBe('2023-07-26');
      });
    });
  });
});
