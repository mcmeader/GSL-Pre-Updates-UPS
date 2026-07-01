import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { WarningModalComponent } from '../../../modal/warning-modal/warning-modal.component';
import { OutboundScanExpandedRowComponent } from './outbound-scan-expanded-row.component';
import { CONST } from './outbound-scan-expanded-row.constant';

describe('OutboundScanExpandedRowComponent', () => {
  let component: OutboundScanExpandedRowComponent;
  let fixture: ComponentFixture<OutboundScanExpandedRowComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OutboundScanExpandedRowComponent],
      imports: [],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(OutboundScanExpandedRowComponent);
    component = fixture.componentInstance;
    component.ngOnChanges();
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<typeof component>);
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.initForm();
    expect(component.form).toBeTruthy();
  });
  // describe('trackingNumberValidation', () => {
  //   it('should validate tracking number', () => {
  //     const event = {
  //       target: {
  //         value: '1Z01E9E1672064780744,1Z01E9E1672064780744',
  //       },
  //     } as unknown as Event;
  //     const trackingFormControl = component.form['controls']['trackingNumbers'];
  //     trackingFormControl.setValue('1Z01E9E1672064780744,1Z01E9E1672064780744');
  //     component.trackingNumberValidation(event);
  //     expect(trackingFormControl.hasError('maxlength')).toBeTruthy();
  //   });
  // });
  describe('submit', () => {
    xit('should submit tracking number and check trackingNumberData', () => {
      const trackingFormControl = component.form['controls']['trackingNumbers'];
      trackingFormControl.setValue('1Z01E9E1672064780744,1Z01E9E1672064780744');
      component.submit();
      expect(component.trackingNumberData).toEqual([
        {
          trackingNumber: '1Z01E9E1672064780744',
          status: 'status 0',
          reason: 'reason 0',
          flex: 'flex 0',
        },
        {
          trackingNumber: '1Z01E9E1672064780744',
          status: 'status 1',
          reason: 'reason 1',
          flex: 'flex 1',
        },
      ]);
    });
  });
  describe('cancel', () => {
    it('should open warning modal with correct data', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.removeTrackingNumberConfirmDialog('1Z01E9E1672064780744', 0);
      expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: {
          header: CONST.REMOVE_TRACKING_NUMBER.HEADER,
          body: CONST.REMOVE_TRACKING_NUMBER.BODY,
          extraText: '1Z01E9E1672064780744',
          confirmButtonText: CONST.WARNING.CONFIRM_BUTTON,
          rejectButtonText: CONST.WARNING.REJECT_BUTTON,
          extraClass: 'large-confirm-btn',
        },
      });
    });
  });
  describe('fileUpload', () => {
    it('should upload file when attempted', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.fileUpload();
      expect(dialogSpy.open).toHaveBeenCalled();
    });
  });
});
