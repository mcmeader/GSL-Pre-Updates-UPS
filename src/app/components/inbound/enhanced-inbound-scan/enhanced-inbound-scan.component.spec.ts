import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { POPUP_OPTIONS } from 'src/app/core/models/inbound/enhanced-inbound-scan';
import { EnhancedInboundScanService } from 'src/app/core/services/inbound/enhanced-inbound/enhanced-inbound-scan.service';
import { MOCK_ENHANCED_INBOUND_SCAN_RESPONSE } from '../../shared/mock-api-return-values.constants';
import { CompletePopupComponent } from './complete-popup/complete-popup.component';
import { EnhancedInboundScanComponent } from './enhanced-inbound-scan.component';
import {
  EnhancedInboundScan,
  MOCK_TABLE_CONSTS,
} from './enhanced-inbound-scan.constants';

describe('EnhancedInboundScanComponent', () => {
  let component: EnhancedInboundScanComponent;
  let fixture: ComponentFixture<EnhancedInboundScanComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let enhancedInboundScanService: jasmine.SpyObj<EnhancedInboundScanService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        EnhancedInboundScanComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: EnhancedInboundScanService,
          useValue: jasmine.createSpyObj(EnhancedInboundScanService, [
            'addEnhancedInboundScan',
            'completeTask',
            'newTrackingNumber',
            'completeFlexTest',
          ]),
        },
        provideNativeDateAdapter(),
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(EnhancedInboundScanComponent);
    component = fixture.componentInstance;
    component.tableData = MOCK_TABLE_CONSTS;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    enhancedInboundScanService = TestBed.inject(
      EnhancedInboundScanService,
    ) as jasmine.SpyObj<EnhancedInboundScanService>;
    enhancedInboundScanService.addEnhancedInboundScan.and.returnValue(
      of({
        status: 'ok',
        code: 200,
        response: MOCK_ENHANCED_INBOUND_SCAN_RESPONSE.response,
      }),
    );
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('CompletePopup', () => {
    it('should open Complete modal with correct options', () => {
      enhancedInboundScanService.completeTask.and.returnValue(
        of({
          message: 'success',
          code: 200,
          status: POPUP_OPTIONS.CONFIRM,
        }),
      );
      dialogSpy.open.and.returnValue({
        afterClosed: () => of('yes'),
      } as MatDialogRef<typeof component>);
      component.openCompletePopup(MOCK_TABLE_CONSTS[0]);
      expect(dialogSpy.open).toHaveBeenCalledWith(CompletePopupComponent, {
        width: '20rem',
        disableClose: true,
        data: MOCK_TABLE_CONSTS[0],
      });
    });
  });
  describe('openCrossReferencePopup', () => {
    // it('should open crossReference modal with correct options', () => {
    //   enhancedInboundScanService.newTrackingNumber.and.returnValue(
    //     of({
    //       message: 'success',
    //       code: 200,
    //       status: 'OK',
    //     }),
    //   );
    //   dialogSpy.open.and.returnValue({
    //     afterClosed: () => of('yes'),
    //   } as MatDialogRef<typeof component>);
    //   component.openCrossReferencePopup(MOCK_TABLE_CONSTS[1]);
    //   expect(dialogSpy.open).toHaveBeenCalledWith(
    //     CrossReferenceScanPopupComponent,
    //     {
    //       width: '21.88rem',
    //       disableClose: true,
    //       data: MOCK_TABLE_CONSTS[1],
    //     },
    //   );
    // });
  });
  describe('openFlexTestPopup', () => {
    // it('should open flex test modal with correct options', () => {
    //   enhancedInboundScanService.completeFlexTest.and.returnValue(
    //     of({
    //       message: 'success',
    //       code: 200,
    //       status: 'OK',
    //     }),
    //   );
    //   dialogSpy.open.and.returnValue({
    //     afterClosed: () => of({ buttonType: 'pass' }),
    //   } as MatDialogRef<typeof component>);
    //   component.openFlexTestPopup(MOCK_TABLE_CONSTS[2]);
    //   expect(dialogSpy.open).toHaveBeenCalledWith(FlexTestPopupComponent, {
    //     width: '20rem',
    //     disableClose: true,
    //     data: MOCK_TABLE_CONSTS[2],
    //   });
    // });
  });
  describe('handlePopup', () => {
    it('should open complete Popup when showButton is true', () => {
      const openPopup = spyOn(component, 'openCompletePopup');
      component.handlePopup(MOCK_TABLE_CONSTS[0]);
      expect(openPopup).toHaveBeenCalled();
    });
    // it('should open Cross Reference Popup when trackingNumUpdateReq is true', () => {
    //   const openPopup = spyOn(component, 'handle');
    //   component.handlePopup(MOCK_TABLE_CONSTS[1]);
    //   expect(openPopup).toHaveBeenCalled();
    // });
    // it('should open Flex Test Popup when flexTestRequired is true', () => {
    //   const openPopup = spyOn(component, 'openFlexTestPopup');
    //   component.handlePopup(MOCK_TABLE_CONSTS[2]);
    //   expect(openPopup).toHaveBeenCalled();
    // });
  });

  describe('addEnhancedInboundScan', () => {
    it('should add enhanced InboundScan', () => {
      const newRecord = [
        {
          trackingNumber: '1Z9372547252222222',
          sortDate: 'March 25, 2024',
          sortCode: 'D1',
        },
      ] as EnhancedInboundScan[];
      component.submit(newRecord);

      expect(component.tableData).toEqual(MOCK_TABLE_CONSTS);
    });
  });
});
