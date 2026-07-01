import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { ExitModalComponent } from './exit-modal.component';
import { BUTTON_CLICK } from './exit-modal.constants';
import { ComponentType } from '@angular/cdk/portal';

describe('ExitModalComponent', () => {
  let component: ExitModalComponent;
  let fixture: ComponentFixture<ExitModalComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = {
    modal: {},
    data: {},
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExitModalComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExitModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onClose', () => {
    it('should close modal if clicking yes or closing dialog box without re-opening modal', () => {
      component.onClose(BUTTON_CLICK.ACCEPT);
      expect(mockDialogRef.close).toHaveBeenCalled();
      expect(mockDialog.open).toHaveBeenCalledTimes(0);
    });

    it('should close modal if clicking no and re-open modal', () => {
      component.input = {
        modal: 'testComponent' as unknown as ComponentType<unknown>,
        data: { data: 'data' },
        ignoreExit: false,
        minWidth: '400px',
      };
      component.onClose(BUTTON_CLICK.REJECT);
      expect(mockDialogRef.close).toHaveBeenCalled();
      expect(mockDialog.open).toHaveBeenCalledOnceWith('testComponent', {
        minWidth: '400px',
        disableClose: true,
        autoFocus: false,
        data: { data: 'data' },
      });
    });
  });
});
