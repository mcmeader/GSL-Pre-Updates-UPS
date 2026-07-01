import type { MockedObject } from 'vitest';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TransferUldComponent } from './transfer-uld.component';

describe('TransferUldComponent', () => {
  let component: TransferUldComponent;
  let fixture: ComponentFixture<TransferUldComponent>;
  let dialogRefSpy: MockedObject<MatDialogRef<TransferUldComponent>>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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

    dialogRefSpy = TestBed.inject(MatDialogRef) as MockedObject<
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
