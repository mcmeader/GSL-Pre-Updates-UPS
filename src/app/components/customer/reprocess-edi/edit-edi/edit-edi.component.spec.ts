import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEdiComponent } from './edit-edi.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('EditEdiComponent', () => {
  let component: EditEdiComponent;
  let fixture: ComponentFixture<EditEdiComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<EditEdiComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEdiComponent],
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

    fixture = TestBed.createComponent(EditEdiComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<EditEdiComponent>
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
