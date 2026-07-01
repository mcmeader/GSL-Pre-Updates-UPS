import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { MatDialog } from '@angular/material/dialog';
import { PackageStatusService } from '@services/package-status/package-status.service';
import { of } from 'rxjs';
import {
  mockPackageStatusResponse,
  packageStatusDetails,
} from '../../../mock-api-return-values.constants';
import { PackageStatusDetailsComponent } from '../../../modal/package-status-details/package-status-details.component';
import { TableTrackingNumberCellComponent } from './table-tracking-number-cell.component';

describe('TableTrackingNumberCellComponent', () => {
  let component: TableTrackingNumberCellComponent;
  let fixture: ComponentFixture<TableTrackingNumberCellComponent>;
  let dialogSpy: MockedObject<MatDialog>;
  let packageStatusService: MockedObject<PackageStatusService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [TableTrackingNumberCellComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: PackageStatusService,
          useValue: jasmine.createSpyObj(PackageStatusService, [
            'getPackageStatus',
          ]),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TableTrackingNumberCellComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    component.trackingNumber = '1Z2S9JB81263363996';
    packageStatusService = TestBed.inject(
      PackageStatusService,
    ) as MockedObject<PackageStatusService>;
    packageStatusService.getPackageStatus.mockReturnValue(
      of(mockPackageStatusResponse),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('openPackageDetails', () => {
    it('should open package status modal', () => {
      component.openPackageDetails();
      expect(dialogSpy.open).toHaveBeenCalledWith(
        PackageStatusDetailsComponent,
        {
          width: '50rem',
          height: '23.94rem',
          disableClose: true,
          data: {
            trackingNumber: '1Z2S9JB81263363996',
            packageStatusDetails: packageStatusDetails,
            isSmartValue: true,
          },
        },
      );
    });
  });
});
