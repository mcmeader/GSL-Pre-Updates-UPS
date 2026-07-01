import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransferUldComponent } from './transfer-uld.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('TransferUldComponent', () => {
  let component: TransferUldComponent;
  let fixture: ComponentFixture<TransferUldComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<TransferUldComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransferUldComponent],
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

    fixture = TestBed.createComponent(TransferUldComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<TransferUldComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onClose', () => {
    it('should close the dialog when attempted', () => {
      component.onClose();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('submit', () => {
    it('should submit the date when form is submitted', () => {
      component.submit();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });
});
