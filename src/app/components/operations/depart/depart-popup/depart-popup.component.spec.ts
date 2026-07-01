import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatePipe } from '@angular/common';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DepartPopupComponent } from './depart-popup.component';

describe('DepartPopupComponent', () => {
  let component: DepartPopupComponent;
  let fixture: ComponentFixture<DepartPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<DepartPopupComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DepartPopupComponent],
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

    fixture = TestBed.createComponent(DepartPopupComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<DepartPopupComponent>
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
