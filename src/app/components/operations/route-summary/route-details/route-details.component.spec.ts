import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from 'src/app/core/services/data/data.service';
import { DeliveryService } from 'src/app/core/services/operations/delivery/delivery.service';
import { PickupService } from 'src/app/core/services/operations/pickup/pickup.service';
import { RouteDetailsComponent } from './route-details.component';

describe('RouteDetailsComponent', () => {
  let component: RouteDetailsComponent;
  let fixture: ComponentFixture<RouteDetailsComponent>;
  let routerSpy: jasmine.SpyObj<Router>;
  let activatedRouteSpy: jasmine.SpyObj<ActivatedRoute>;
  let dataServiceSpy: jasmine.SpyObj<DataService>;
  let deliveryServiceSpy: jasmine.SpyObj<DeliveryService>;
  let pickupServiceSpy: jasmine.SpyObj<PickupService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RouteDetailsComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, ['navigate']),
        },
        {
          provide: DataService,
          useValue: jasmine.createSpyObj(DataService, ['setInfoNotice']),
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParams: { date: '01/15/2024' },
            },
          },
        },
        {
          provide: DeliveryService,
          useValue: jasmine.createSpyObj(DeliveryService, ['createDelivery']),
        },
        {
          provide: PickupService,
          useValue: jasmine.createSpyObj(PickupService, ['createPickup']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RouteDetailsComponent);
    component = fixture.componentInstance;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRouteSpy = TestBed.inject(
      ActivatedRoute,
    ) as jasmine.SpyObj<ActivatedRoute>;
    dataServiceSpy = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    deliveryServiceSpy = TestBed.inject(
      DeliveryService,
    ) as jasmine.SpyObj<DeliveryService>;
    pickupServiceSpy = TestBed.inject(
      PickupService,
    ) as jasmine.SpyObj<PickupService>;
    dataServiceSpy.setInfoNotice.and.callThrough();
    deliveryServiceSpy.createDelivery.and.callThrough();
    pickupServiceSpy.createPickup.and.callThrough();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('goBack', () => {
    it('should navigate back to route summary', () => {
      component.goBack();

      expect(routerSpy.navigate).toHaveBeenCalled();
      const navArgs = routerSpy.navigate.calls.mostRecent().args;
      expect(navArgs[0]).toContain('route-summary');
    });

    it('should preserve query params when navigating back', () => {
      const mockQueryParams = { date: '01/15/2024', test: 'value' };
      activatedRouteSpy.snapshot.queryParams = mockQueryParams;

      component.goBack();

      const navArgs = routerSpy.navigate.calls.mostRecent().args;
      expect(navArgs[1]).toEqual({ queryParams: mockQueryParams });
    });

    it('should navigate with empty query params when none exist', () => {
      activatedRouteSpy.snapshot.queryParams = {};

      component.goBack();

      const navArgs = routerSpy.navigate.calls.mostRecent().args;
      expect(navArgs[1]).toEqual({ queryParams: {} });
    });
  });

  describe('Component Properties', () => {
    it('should have CONSTANTS defined', () => {
      expect(component.CONSTANTS).toBeDefined();
    });

    it('should have SRC defined', () => {
      expect(component.SRC).toBeDefined();
    });
  });
});
