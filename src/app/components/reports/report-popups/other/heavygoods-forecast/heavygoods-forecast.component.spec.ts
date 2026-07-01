import type { ComponentFixture } from '@angular/core/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { OtherReportsService } from '@services/reports/other/other-reports.service';
import { heavygoodsForecast } from '@shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from '@shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '@shared/modal/shared/warning-modal/warning-modal.component';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { HeavygoodsForecastComponent } from './heavygoods-forecast.component';
import { INBOUND_FORECAST } from './heavygoods-forecast.constants';
describe('HeavygoodsForecastComponent', () => {
  let component: HeavygoodsForecastComponent;
  let fixture: ComponentFixture<HeavygoodsForecastComponent>;
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    inboundForecast: new FormControl(INBOUND_FORECAST[0].value),
    from: new FormControl(new Date()),
    to: new FormControl(new Date()),
  });
  let dialogSpy: MockedObject<MatDialog>;
  let otherReportsService: MockedObject<OtherReportsService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [HeavygoodsForecastComponent],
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
          provide: OtherReportsService,
          useValue: jasmine.createSpyObj(OtherReportsService, [
            'getHeavyGoodsForecastReport',
          ]),
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(HeavygoodsForecastComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    otherReportsService = TestBed.inject(
      OtherReportsService,
    ) as MockedObject<OtherReportsService>;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.foreCastForm).toBeTruthy();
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
      component.onExit();
      expect(mockDialog.open).toHaveBeenCalledWith(
        HeavygoodsForecastComponent,
        {
          width: '25rem',
          disableClose: true,
          autoFocus: false,
          data: component.foreCastForm,
        },
      );
    }));
  });
  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      otherReportsService.getHeavyGoodsForecastReport.mockReturnValue(
        of({
          response: {
            heavygoodsForecast: heavygoodsForecast,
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
