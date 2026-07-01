import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EnterShipperComponent } from './enter-shipper.component';

describe('EnterShipperComponent', () => {
  let component: EnterShipperComponent;
  let fixture: ComponentFixture<EnterShipperComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<EnterShipperComponent>,
    ['close'],
  );
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnterShipperComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterShipperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
