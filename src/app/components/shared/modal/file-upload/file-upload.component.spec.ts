import type { MockedObject } from 'vitest';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { UploadStatus } from './file-upload.constants';

describe('FileUploadComponent', () => {
  let component: FileUploadComponent;
  let fixture: ComponentFixture<FileUploadComponent>;
  let matDialogSpy: MockedObject<MatDialog>;
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<FileUploadComponent>,
    ['close'],
  );
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [FileUploadComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'close']),
        },
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: { file: { name: 'test.csv' } } },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(FileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(FileUploadComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    matDialogSpy.open.mockReturnValue({
      afterClosed: () =>
        of({
          button: 'CONFIRM',
        }),
    } as MatDialogRef<typeof component>);
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onFileDropped', () => {
    it('should call onFileDropped and check file', () => {
      const spy = vi.spyOn(component, 'prepareFile');
      const event = [
        {
          name: 'test.csv',
        },
      ] as unknown as FileList;
      component.onFileDropped(event);
      expect(component.file).toBeTruthy();
      expect(spy).toHaveBeenCalled();
    });
  });
  describe('fileBrowseHandler', () => {
    it('should call fileBrowseHandler and check file', () => {
      const spy = vi.spyOn(component, 'prepareFile');
      const event = {
        target: {
          files: [
            {
              name: 'test.csv',
            },
          ],
        },
      } as unknown as Event;
      component.fileBrowseHandler(event);
      expect(component.file).toBeTruthy();
      expect(spy).toHaveBeenCalled();
    });
  });
  describe('prepareFile', () => {
    it('should call prepareFile and check uploadStatus', async () => {
      const file1 = new File([], 'test.csv', {
        type: 'text/csv',
      });
      component.file = {
        progress: 5,
        fileItem: file1,
      };
      component.prepareFile();
      setTimeout(() => {
        expect(component.uploadStatus).toBe(UploadStatus.IN_PROGRESS);
      }, 200);
    });
    it('should call prepareFile and uploadStatus must be SUCCESS', async () => {
      const file1 = new File([], 'test.csv', {
        type: 'text/csv',
      });
      component.file = {
        progress: 0,
        fileItem: file1,
      };
      component.prepareFile();
      setTimeout(() => {
        expect(component.uploadStatus).toBe(UploadStatus.SUCCESS);
      }, 200 * 20);
    });
    it('should call prepareFile and uploadStatus must be Failed when invalid file uploaded', async () => {
      const file1 = new File([], 'test.csv', {
        type: 'text/csv',
      });
      component.file = {
        progress: 0,
        fileItem: file1,
      };
      component.isTrackingNumberUpload = true;
      component.prepareFile();
      setTimeout(() => {
        expect(component.uploadStatus).toBe(UploadStatus.FAILED);
      }, 200);
    });
  });
  describe('closeFileUploadPopup', () => {
    it('should close the modal when clicking close button', () => {
      component.closeFileUploadPopup();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
    it('should open file delete confirm dialog', () => {
      const spy = vi.spyOn(component, 'cancel');
      component.file = {
        progress: 100,
        fileItem: new File([], 'test.csv'),
      };
      component.closeFileUploadPopup();
      expect(spy).toHaveBeenCalled();
    });
  });
  describe('cancel', () => {
    it('should open a file delete confirm dialog ', () => {
      component.cancel();
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
    it('should check confirm dialog button click and open file upload dialog ', () => {
      const spy = vi.spyOn(component, 'reOpenfileUpload');
      matDialogSpy.open.mockReturnValue({
        afterClosed: () =>
          of({
            button: 'BACK',
          }),
      } as MatDialogRef<typeof component>);
      component.cancel();
      expect(matDialogSpy.open).toHaveBeenCalled();
      expect(spy).toHaveBeenCalled();
    });
  });
  describe('reOpenfileUpload', () => {
    it('should open a fileUpload ', () => {
      component.reOpenfileUpload();
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
  });
});
