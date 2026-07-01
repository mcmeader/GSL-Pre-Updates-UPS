import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { POPUP_OPTIONS } from '@models/inbound/enhanced-inbound-scan';
import { EnhancedInboundScanService } from '@services/inbound/enhanced-inbound/enhanced-inbound-scan.service';
import { MOCK_ENHANCED_INBOUND_SCAN_RESPONSE } from '@shared/mock-api-return-values.constants';
import { of } from 'rxjs';
import { CompletePopupComponent } from './complete-popup/complete-popup.component';
import { EnhancedInboundScanComponent } from './enhanced-inbound-scan.component';
import type { EnhancedInboundScan } from './enhanced-inbound-scan.constants';
import { MOCK_TABLE_CONSTS } from './enhanced-inbound-scan.constants';

describe('EnhancedInboundScanComponent', () => {
  let component: EnhancedInboundScanComponent;
  let fixture: ComponentFixture<EnhancedInboundScanComponent>;
  let dialogSpy: MockedObject<MatDialog>;
  let enhancedInboundScanService: MockedObject<EnhancedInboundScanService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    enhancedInboundScanService = TestBed.inject(
      EnhancedInboundScanService,
    ) as MockedObject<EnhancedInboundScanService>;
    enhancedInboundScanService.addEnhancedInboundScan.mockReturnValue(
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
      enhancedInboundScanService.completeTask.mockReturnValue(
        of({
          message: 'success',
          code: 200,
          status: POPUP_OPTIONS.CONFIRM,
        }),
      );
      dialogSpy.open.mockReturnValue({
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
      const openPopup = vi.spyOn(component, 'openCompletePopup');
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
