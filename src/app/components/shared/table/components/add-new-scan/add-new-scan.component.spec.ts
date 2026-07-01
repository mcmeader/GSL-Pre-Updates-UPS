import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { BehaviorSubject, of } from 'rxjs';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { WarehouseOutboundService } from 'src/app/core/services/inbound/warehouse-outbound/warehouse-outbound.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { FileUploadComponent } from '../../../file-upload/file-upload.component';
import { mockSortCodes } from '../../../mock-api-return-values.constants';
import { commaSeperateTrackingNumber } from '../../../validators';
import { AddNewScanComponent } from './add-new-scan.component';

describe('AddNewScanComponent', () => {
  let component: AddNewScanComponent;
  let fixture: ComponentFixture<AddNewScanComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let sortCodeService: jasmine.SpyObj<SortCodeService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AddNewScanComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['csvFileToJSON']),
        },
        {
          provide: WarehouseOutboundService,
          useValue: jasmine.createSpyObj(WarehouseOutboundService, [
            'outboundScan',
          ]),
        },
        {
          provide: SortCodeService,
          useValue: jasmine.createSpyObj(SortCodeService, ['getSortCodes']),
        },
        {
          useValue: {
            uploadTrackingNumbers$: new BehaviorSubject(null),
          },
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        provideNativeDateAdapter(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddNewScanComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    component.form = new FormGroup({
      sortDate: new FormControl(new Date(), Validators.required),
      sortCode: new FormControl(null, Validators.required),
      trackingNumbers: new FormControl('', [
        Validators.required,
        commaSeperateTrackingNumber,
      ]),
    });
    sortCodeService = TestBed.inject(
      SortCodeService,
    ) as jasmine.SpyObj<SortCodeService>;
    sortCodeService.getSortCodes.and.returnValue(
      of({
        response: {
          sortCodes: mockSortCodes,
        },
        status: 'ok',
        code: 200,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('fileUpload', () => {
    it('should open file upload modal with correct options', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of(new File([], 'test.csv')),
      } as MatDialogRef<typeof component>);

      component.fileUpload();
      expect(dialogSpy.open).toHaveBeenCalledWith(FileUploadComponent, {
        data: { trackingNumber: true },
      });
    });
  });

  describe('resetValidationFlag', () => {
    it('should reset validation flag', () => {
      component.resetValidationFlag();
      expect(component.isFormSubmitted).toBeFalse();
      expect(component.isInvalidTrackingNumber).toBeFalse();
    });
  });

  describe('clickSubmit', () => {
    it('should emit new form value and reset form', () => {
      const emitSpy = spyOn(component.emitSubmit, 'emit');
      const newRecord = [
        {
          sortCode: 'D1',
          sortDate: 'March 25, 2024',
          trackingNumber: '1Z9372547252222222',
        },
      ];
      component.form = new FormGroup({
        sortDate: new FormControl({ value: 'March 25, 2024', disabled: false }),
        sortCode: new FormControl({ value: 'D1', disabled: false }),
        trackingNumbers: new FormControl({
          value: '1Z9372547252222222',
          disabled: false,
        }),
      });
      component.clickSubmit();
      expect(emitSpy).toHaveBeenCalledWith(newRecord);
      expect(component.form.getRawValue().trackingNumbers).toBeNull();
      expect(component.form.getRawValue().sortCode).toBeNull();
    });
  });
});
