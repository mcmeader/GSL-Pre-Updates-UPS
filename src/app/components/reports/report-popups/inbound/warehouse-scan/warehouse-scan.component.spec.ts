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
import { InboundReportsService } from '@services/reports/inbound/inbound-reports.service';
import { BUTTON_CLICK } from '@shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '@shared/modal/shared/warning-modal/warning-modal.component';
import { of } from 'rxjs';
import { sortCodeAllOption } from 'src/app/components/reports/reports.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { WarehouseScanComponent } from './warehouse-scan.component';

describe('WarehouseScanComponent', () => {
  let component: WarehouseScanComponent;
  let fixture: ComponentFixture<WarehouseScanComponent>;
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    sortDate: new FormControl(new Date()),
    sortCode: new FormControl(sortCodeAllOption.value),
  });
  let dialogSpy: MockedObject<MatDialog>;
  let inboundReportsService: MockedObject<InboundReportsService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [WarehouseScanComponent],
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
          provide: InboundReportsService,
          useValue: jasmine.createSpyObj(InboundReportsService, [
            'getWareHouseScanReport',
          ]),
        },
        {
          provide: SortCodeService,
          useValue: jasmine.createSpyObj(SortCodeService, ['sortCodeOption']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseScanComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    inboundReportsService = TestBed.inject(
      InboundReportsService,
    ) as MockedObject<InboundReportsService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.warehouseScanForm).toBeTruthy();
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
        disableClose: true,
        autoFocus: false,
        width: '24.375rem',
        minHeight: '15.2rem',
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
      component.onExit();
      expect(mockDialog.open).toHaveBeenCalledWith(WarehouseScanComponent, {
        width: '25rem',
        disableClose: true,
        autoFocus: false,
        data: component.warehouseScanForm,
      });
    }));
  });
  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      inboundReportsService.getWareHouseScanReport.mockReturnValue(
        of({
          code: 200,
          status: 'OK',
          response: {
            warehouseScan: [],
          },
        }),
      );
      component.getReport();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
