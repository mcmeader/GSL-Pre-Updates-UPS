import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { POPUP_OPTIONS } from 'src/app/core/models/inbound/enhanced-inbound-scan';
import { FlexTestPopupComponent } from './flex-test-popup.component';

describe('FlexTestPopupComponent', () => {
  let component: FlexTestPopupComponent;
  let fixture: ComponentFixture<FlexTestPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<FlexTestPopupComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlexTestPopupComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FlexTestPopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<FlexTestPopupComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('close', () => {
    it('should close the dialog when attempted', () => {
      component.close();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('submit', () => {
    it('should submit the date when form is submitted', () => {
      component.submit(POPUP_OPTIONS.CONFIRM);
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });
});
