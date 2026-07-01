import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditSwapComponent } from './add-edit-swap.component';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';

describe('AddEditSwapComponent', () => {
  let component: AddEditSwapComponent;
  let fixture: ComponentFixture<AddEditSwapComponent>;

  const dialogMock = {
    close: () => {},
  };
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditSwapComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditSwapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
