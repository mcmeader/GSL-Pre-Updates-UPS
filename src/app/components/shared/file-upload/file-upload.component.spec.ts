import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { FileUploadComponent } from './file-upload.component';
import { UploadStatus } from './file-upload.constants';

describe('FileUploadComponent', () => {
  let component: FileUploadComponent;
  let fixture: ComponentFixture<FileUploadComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<FileUploadComponent>,
    ['close'],
  );
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FileUploadComponent],
      imports: [],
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
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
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
      const spy = spyOn(component, 'prepareFile');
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
      const spy = spyOn(component, 'prepareFile');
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
    it('should call prepareFile and check uploadStatus', (done) => {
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
        done();
      }, 200);
    });
    it('should call prepareFile and uploadStatus must be SUCCESS', (done) => {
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
        done();
      }, 200 * 20);
    });
    it('should call prepareFile and uploadStatus must be Failed when invalid file uploaded', (done) => {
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
        done();
      }, 200);
    });
  });
  describe('closeFileUploadPopup', () => {
    it('should close the modal when clicking close button', () => {
      component.closeFileUploadPopup();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
    it('should open file delete confirm dialog', () => {
      const spy = spyOn(component, 'cancel');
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
      const spy = spyOn(component, 'reOpenfileUpload');
      matDialogSpy.open.and.returnValue({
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
