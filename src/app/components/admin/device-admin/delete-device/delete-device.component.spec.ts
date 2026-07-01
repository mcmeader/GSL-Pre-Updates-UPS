import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { DeleteDeviceComponent } from './delete-device.component';

describe('DeleteDeviceComponent', () => {
  let component: DeleteDeviceComponent;
  let fixture: ComponentFixture<DeleteDeviceComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<DeleteDeviceComponent>>;

  const mockDialogData = {
    id: 123,
    driverId: 'D1',
    email: 'test@test.com',
    modelNo: 'M1',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeleteDeviceComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteDeviceComponent);
    component = fixture.componentInstance;

    mockDialogRef = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<DeleteDeviceComponent>
    >;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  describe('onClose', () => {
    it('should close dialog with id when ACCEPT button is clicked', () => {
      component.onClose(BUTTON_CLICK.ACCEPT);
      expect(mockDialogRef.close).toHaveBeenCalledWith(123);
    });

    it('should close dialog without data when CANCEL button is clicked', () => {
      component.onClose(BUTTON_CLICK.REJECT);
      expect(mockDialogRef.close).toHaveBeenCalledWith();
    });
  });
});
