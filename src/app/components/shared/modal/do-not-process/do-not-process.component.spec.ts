import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DoNotProcessComponent } from './do-not-process.component';

describe('DoNotProcessComponent', () => {
  let component: DoNotProcessComponent;
  let fixture: ComponentFixture<DoNotProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoNotProcessComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialogRef<DoNotProcessComponent>,
          useValue: jasmine.createSpyObj(MatDialogRef<DoNotProcessComponent>, [
            'close',
          ]),
        },
        {
          provide: MAT_DIALOG_DATA,
          useValue: { trackingNumberList: [] },
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoNotProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
