import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { PackageHistory } from 'src/app/core/models/package-tracking.model';
import { PackageUtils } from 'src/app/core/utils/package/package.utils';
import { PackageHistoryComponent } from './package-history.component';

describe('PackageHistoryComponent', () => {
  let component: PackageHistoryComponent;
  let fixture: ComponentFixture<PackageHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackageHistoryComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [PackageUtils],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageHistoryComponent);
    component = fixture.componentInstance;
  });
  beforeEach(async () => {
    fixture = TestBed.createComponent(PackageHistoryComponent);
    component = fixture.componentInstance;

    component.packageHistory = {
      addressValidationHistory: [],
      buildingScan: [],
      delivery: [],
      exception: [],
      handoverScan: [],
      manifestHistory: [],
      pickup: [],
      intercept: [
        {
          dateTimestamp: '2023-09-13 23:28:17',
          eventDescription: 'REDELTO ADD',
          source: 'Intercept',
          userID: null,
          eventCreated: '2023-09-28 04:09:14',
          futureDate: 'N/A',
        },
      ],
    } as unknown as PackageHistory;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should set history event on changes', () => {
    component.ngOnChanges();
    expect(component.historyEvents.length).toBe(1);
  });

  it('should export package history data in csv file format', () => {});

  it('should export package history data in csv file format when PAckage history has all properties but Intercepts', () => {});

  it('should export package history data in csv file format when PAckage history has no properties', () => {});

  it('should get formated date and time', () => {
    const dateTimeString = `2023-09-13 23:28:17`;
    const result = component.formatDateTime(dateTimeString);
    expect(result).toBe('Sep 13, 2023 AT 23:28:17');
  });
});
