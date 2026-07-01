import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { PackageStatusService } from 'src/app/core/services/package-status/package-status.service';
import {
  mockPackageStatusResponse,
  packageStatusDetails,
} from '../../../mock-api-return-values.constants';
import { PackageStatusDetailsComponent } from '../../../modal/package-status-details/package-status-details.component';
import { TableTrackingNumberCellComponent } from './table-tracking-number-cell.component';

describe('TableTrackingNumberCellComponent', () => {
  let component: TableTrackingNumberCellComponent;
  let fixture: ComponentFixture<TableTrackingNumberCellComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let packageStatusService: jasmine.SpyObj<PackageStatusService>;

  beforeEach(async () => {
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
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    component.trackingNumber = '1Z2S9JB81263363996';
    packageStatusService = TestBed.inject(
      PackageStatusService,
    ) as jasmine.SpyObj<PackageStatusService>;
    packageStatusService.getPackageStatus.and.returnValue(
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
