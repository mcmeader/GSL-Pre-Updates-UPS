import type { ComponentFixture } from '@angular/core/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { PositionBasedReportsService } from '@services/reports/position-based/position-based-reports.service';
import { mockOutboundExtract } from '@shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from '@shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '@shared/modal/shared/warning-modal/warning-modal.component';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { of } from 'rxjs';
import { sortCodeAllOption } from 'src/app/components/reports/reports.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { REPORT_TYPES } from '../outbound-scan/outbound-scan.constants';
import { OutboundExtractComponent } from './outbound-extract.component';

describe('OutboundExtractComponent', () => {
  let component: OutboundExtractComponent;
  let fixture: ComponentFixture<OutboundExtractComponent>;
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    sortDate: new FormControl(new Date()),
    sortCode: new FormControl(sortCodeAllOption.value),
    reportType: new FormControl(REPORT_TYPES[0].value),
  });
  let dialogSpy: MockedObject<MatDialog>;
  let positionBasedReportsService: MockedObject<PositionBasedReportsService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [OutboundExtractComponent],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
        {
          provide: PositionBasedReportsService,
          useValue: jasmine.createSpyObj(PositionBasedReportsService, [
            'getOutboundExtractReport',
          ]),
        },
        {
          provide: SortCodeService,
          useValue: jasmine.createSpyObj(SortCodeService, ['sortCodeOption']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OutboundExtractComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    positionBasedReportsService = TestBed.inject(
      PositionBasedReportsService,
    ) as MockedObject<PositionBasedReportsService>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.outBoundExtractForm).toBeTruthy();
  });
  describe('onExit', () => {
    it('should close this modal and open the close window', () => {
      dialogSpy.open.mockReturnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
      } as MatDialogRef<typeof component>);
      component.onExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
      expect(mockDialog.open).toHaveBeenCalledTimes(1);
      expect(mockDialog.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: {
          header: CLOSE_MODAL.HEADER,
          body: CLOSE_MODAL.BODY,
          confirmButtonText: CLOSE_MODAL.CONFIRM_BUTTON,
          rejectButtonText: CLOSE_MODAL.REJECT_BUTTON,
        },
      });
    });
    it('should reOpen Popup when button click rejected', fakeAsync(() => {
      dialogSpy.open.mockReturnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
      } as MatDialogRef<typeof component>);
      tick(0);
      component.reOpenPopup();
      expect(mockDialog.open).toHaveBeenCalledWith(OutboundExtractComponent, {
        width: '25rem',
        disableClose: true,
        autoFocus: false,
        data: component.outBoundExtractForm,
      });
    }));
  });
  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      positionBasedReportsService.getOutboundExtractReport.mockReturnValue(
        of({
          response: {
            outboundExtract: mockOutboundExtract,
          },
          status: 'ok',
          code: 200,
        }),
      );
      component.getReport();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
