import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatePipe } from '@angular/common';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ArrivePopupComponent } from './arrive-popup.component';

describe('ArrivePopupComponent', () => {
  let component: ArrivePopupComponent;
  let fixture: ComponentFixture<ArrivePopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ArrivePopupComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArrivePopupComponent],
      providers: [
        FormBuilder,
        DatePipe,
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ArrivePopupComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<ArrivePopupComponent>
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
