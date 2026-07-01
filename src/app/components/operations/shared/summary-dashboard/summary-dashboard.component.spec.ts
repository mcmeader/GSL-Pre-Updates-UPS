import { NO_ERRORS_SCHEMA, SimpleChange, SimpleChanges } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { RouteSummary } from 'src/app/core/models/operations/operations-summary.model';
import { MOCK_ROUTE_SUMMARY_RESPONSE } from '../../route-summary/route-summary.constants';
import { SummaryDashboardComponent } from './summary-dashboard.component';

describe('SummaryDashboardComponent', () => {
  let component: SummaryDashboardComponent;
  let fixture: ComponentFixture<SummaryDashboardComponent>;
  const mockOperationsSummaryData = [
    {
      deliveryStops: {
        total: 10,
        completed: 7,
        pending: 3,
      },
      deliveryVolume: {
        total: 15,
        completed: 10,
        pending: 5,
      },
      pickupStops: {
        total: 10,
        completed: 7,
        pending: 3,
      },
      pickupVolume: {
        completed: 10,
      },
    } as RouteSummary,
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SummaryDashboardComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SummaryDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should convert the data to Operation dashboard type', () => {
      component.ngOnInit();
      expect(component.dataSource).not.toBeNull();
    });

    describe('convertDataForSummary', () => {
      it('should get all stops and volume for datasource', () => {
        component.convertDataForSummary(mockOperationsSummaryData);
        expect(component.totalDeliveryStops).toBe(10);
      });
    });
  });

  describe('ngOnChanges', () => {
    it('should reflect changes when date changes', () => {
      spyOn(component, 'clearTheTable');
      spyOn(component, 'convertDataForSummary');
      const simpleChanges: SimpleChanges = {
        summaryData$: {
          currentValue: of(MOCK_ROUTE_SUMMARY_RESPONSE),
          previousValue: of(MOCK_ROUTE_SUMMARY_RESPONSE),
          firstChange: false,
        } as SimpleChange,
      };
      component.ngOnChanges(simpleChanges);

      expect(component.clearTheTable).toHaveBeenCalled();
      expect(component.convertDataForSummary).toHaveBeenCalledWith(
        MOCK_ROUTE_SUMMARY_RESPONSE.response.routesummary,
      );
    });
  });
});
