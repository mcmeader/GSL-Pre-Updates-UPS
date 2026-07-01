import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { WarningModalComponent } from '@shared/modal/shared/warning-modal/warning-modal.component';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { CloseUldModalComponent } from './close-uld-modal.component';

describe('CloseUldModalComponent', () => {
  let component: CloseUldModalComponent;
  let fixture: ComponentFixture<CloseUldModalComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dialogSpy: MockedObject<MatDialog>;
  const dialogData = {
    rowData: {
      id: 123,
      equipmentNumber: 'B7040S92WQ0',
      equipmentType: 'Container - C',
      sealNumber: 'SealNum',
      createSortDate: 'May 10, 2023',
      sort: 'Sunrise - S',
      loadName: 'GB 1719 T GNDD',
      loadChart: 'LoadChart',
      movement: 'Movement',
      parentUld: 'UPST192920',
      type: 'UP',
      positionBelt: 'TEST-INTERNATIONAL',
      positionBay: '00001',
      sealControl: '123456789',
      uldCount: 1,
    },
    index: 0,
    percentage: 90,
  };
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [CloseUldModalComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(CloseUldModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onClose', () => {
    it('should call onClose method and reopen popup if reject button click', () => {
      const spyOnDialogRef = vi.spyOn(component.dialogRef, 'close');
      const spyOnReOpenCloseULDPopup = vi.spyOn(
        component,
        'reOpenCloseULDPopup',
      );
      component.onClose('reject');
      expect(spyOnDialogRef).toHaveBeenCalledWith(component.closeUldForm.value);
      expect(spyOnReOpenCloseULDPopup).toHaveBeenCalled();
    });
  });
  describe('reOpenCloseULDPopup', () => {
    it('should open close Uld modal with correct options', () => {
      dialogSpy.open.mockReturnValue({
        afterClosed: () =>
          of({
            delete: {
              index: 1,
            },
          }),
      } as MatDialogRef<typeof component>);
      component.reOpenCloseULDPopup();
      expect(dialogSpy.open).toHaveBeenCalledWith(CloseUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: {
          ...dialogData,
        },
      });
    });
  });
  describe('getSort', () => {
    it('should get appropriate sort from SUNRISE accronym', () => {
      const sortType = 'Sunrise - S';
      const result = component.getSort(sortType);
      expect(result).toBe('S');
    });
    it('should get appropriate sort from MORNING accronym', () => {
      const sortType = 'Morning - M';
      const result = component.getSort(sortType);
      expect(result).toBe('M');
    });
    it('should get appropriate sort from DAY accronym', () => {
      const sortType = 'Day - D';
      const result = component.getSort(sortType);
      expect(result).toBe('D');
    });
    it('should get appropriate sort from TWILIGHT accronym', () => {
      const sortType = 'Twilight - T';
      const result = component.getSort(sortType);
      expect(result).toBe('T');
    });
    it('should get appropriate sort from NIGHT accronym', () => {
      const sortType = 'Night - N';
      const result = component.getSort(sortType);
      expect(result).toBe('N');
    });
    it('should get appropriate sort from PRELOAD accronym', () => {
      const sortType = 'Preload - P';
      const result = component.getSort(sortType);
      expect(result).toBe('P');
    });
    it('should get appropriate sort from SUNRISE accronym', () => {
      const sortType = 'Local - L';
      const result = component.getSort(sortType);
      expect(result).toBe('L');
    });
    it('should get appropriate sort from Afternoon accronym', () => {
      const sortType = 'Afternoon - A';
      const result = component.getSort(sortType);
      expect(result).toBe('A');
    });
    it('should get nothing if not an existing sort ', () => {
      const sortType = '1232432';
      const result = component.getSort(sortType);
      expect(result).toBe('');
    });
  });
  describe('cancel', () => {
    it('should open warning modal with correct data', () => {
      dialogSpy.open.mockReturnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.cancel();
      expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        disableClose: true,
        width: '24.375rem',
        minHeight: '15.2rem',
        autoFocus: false,
        data: {
          header: component.CONST.CANCEL_MODAL.HEADER,
          body: component.CONST.CANCEL_MODAL.BODY,
          confirmButtonText: component.CONST.CANCEL_MODAL.CONFIRM_BUTTON,
          rejectButtonText: component.CONST.CANCEL_MODAL.REJECT_BUTTON,
          extraClass: 'large-confirm-btn',
        },
      });
    });
  });
  describe('getFormatedDate', () => {
    it('should date in YYYY-MM-DD format', () => {
      const date = new Date(
        'Thu Nov 02 2023 11:37:23 GMT-0400 (Eastern Daylight Time)',
      );
      const formatedDate = component.getFormatedDate(date);
      expect(formatedDate).toBe('2023-11-02');
    });
  });
  describe('submit', () => {
    it('should execute submit method when button is click', () => {
      const spyOnDialogRef = vi.spyOn(component.dialogRef, 'close');
      component.submit();
      expect(spyOnDialogRef).toHaveBeenCalledWith({
        delete: true,
        percentage: 90,
        index: 0,
      });
    });
  });
});
