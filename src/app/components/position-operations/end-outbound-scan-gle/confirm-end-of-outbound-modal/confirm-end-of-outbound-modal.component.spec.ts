import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { mockMovements } from 'src/app/components/shared/mock-api-return-values.constants';
import { EndOutboundScanGleService } from 'src/app/core/services/position-operations/end-outbound-scan-gle/end-outbound-scan-gle.service';
import { EndScanSuccessfulModalComponent } from '../end-scan-successful-modal/end-scan-successful-modal.component';
import { ConfirmEndOfOutboundModalComponent } from './confirm-end-of-outbound-modal.component';

describe('ConfirmEndOfOutboundModalComponent', () => {
  let component: ConfirmEndOfOutboundModalComponent;
  let fixture: ComponentFixture<ConfirmEndOfOutboundModalComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let endOutboundScanGleService: jasmine.SpyObj<EndOutboundScanGleService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfirmEndOfOutboundModalComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: mockMovements[0],
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: EndOutboundScanGleService,
          useValue: jasmine.createSpyObj(EndOutboundScanGleService, [
            'closeMovement',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmEndOfOutboundModalComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    endOutboundScanGleService = TestBed.inject(
      EndOutboundScanGleService,
    ) as jasmine.SpyObj<EndOutboundScanGleService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('endOutboundScan', () => {
    it('should open close endOutboundScan modal with correct options', () => {
      endOutboundScanGleService.closeMovement.and.returnValue(
        of({
          response: 'Movement closed successfully',
          status: 'ok',
          code: 200,
        }),
      );
      dialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            index: 1,
          }),
      } as MatDialogRef<typeof component>);
      component.endOutboundScan();
      expect(dialogSpy.open).toHaveBeenCalledWith(
        EndScanSuccessfulModalComponent,
        {
          width: '24.38rem',
          disableClose: true,
          autoFocus: false,
          data: {
            ...component.data,
            index: undefined,
            message: 'Movement closed successfully',
          },
        },
      );
    });
  });
});
