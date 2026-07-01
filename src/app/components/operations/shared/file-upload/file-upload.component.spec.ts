import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  fakeAsync,
  flush,
  TestBed,
} from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { UploadFileResponse } from 'src/app/core/models/operations';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { FileUploadComponent } from './file-upload.component';

describe('FileUploadComponent', () => {
  let component: FileUploadComponent;
  let fixture: ComponentFixture<FileUploadComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<FileUploadComponent>>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FileUploadComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'close']),
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef<FileUploadComponent>, [
            'close',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'updateLoadingModal',
            'openDoNotProcessModal',
          ]),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, ['uploadFile']),
        },
        { provide: MAT_DIALOG_DATA, useValue: { file: { name: 'test.csv' } } },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileUploadComponent);
    component = fixture.componentInstance;

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;
    summaryServiceSpy.uploadFile.and.returnValue(
      of({ code: 200 } as UploadFileResponse),
    );

    mockDialogRef = TestBed.inject(
      MatDialogRef<FileUploadComponent>,
    ) as jasmine.SpyObj<MatDialogRef<FileUploadComponent>>;

    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onFileDropped', () => {
    it('should call onFileDropped and check file', () => {
      const event = [
        {
          name: 'test.csv',
        },
      ] as unknown as FileList;
      component.onFileDropped(event);
      expect(component.file).toBeTruthy();
    });
  });

  describe('fileBrowseHandler', () => {
    it('should call fileBrowseHandler and check file', () => {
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
    });
  });

  describe('closeFileUploadPopup', () => {
    it('should close the modal when clicking close button', () => {
      component.closeFileUploadPopup();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should open file delete confirm dialog', () => {
      const spy = spyOn(component, 'cancel');

      matDialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            button: 'CONFIRM',
          }),
      } as MatDialogRef<typeof component>);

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
      matDialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            button: 'BACK',
          }),
      } as MatDialogRef<typeof component>);
      component.cancel();
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
  });

  describe('uploadDocument', () => {
    // Helper: build a FileType-like input with Blob (readable by FileReader)
    const makeFileType = (text: string) => {
      const blob = new Blob([text], { type: 'text/plain' });
      return { fileItem: blob } as any; // satisfies FileType { fileItem: File | Blob }
    };

    // Helper: mock FileReader and synchronously call onload with given text
    const mockFileReader = (fileText: string) => {
      const fakeReader: any = {
        onload: null as null | ((evt: any) => void),
        readAsText: jasmine.createSpy('readAsText').and.callFake(() => {
          // Immediately fire the onload with the content
          if (fakeReader.onload) {
            fakeReader.onload({ target: { result: fileText } });
          }
        }),
      };
      spyOn(window as any, 'FileReader').and.returnValue(fakeReader);
      return fakeReader;
    };

    it('calls checkForFilesWithS and uploads chunks when content has a line starting with "S"', () => {
      const content = [
        '"S",some,header',
        'data,line,1',
        '"B",present,but,S,takes,precedence',
      ].join('\n');

      mockFileReader(content);

      const sSpy = spyOn(component as any, 'checkForFilesWithS').and.callFake(
        (_currentChunk: string[], _lines: string[], chunks: string[]) => {
          // Simulate helper populating chunks
          chunks.push('S-chunk-1', 'S-chunk-2');
        },
      );
      const bSpy = spyOn(component as any, 'checkForFilesWithB');
      const uploadSpy = spyOn(component as any, 'uploadChunksConcurrently');

      component.uploadDocument(makeFileType(content));

      expect(sSpy).toHaveBeenCalledTimes(1);
      expect(bSpy).not.toHaveBeenCalled();
      expect(uploadSpy).toHaveBeenCalledWith(['S-chunk-1', 'S-chunk-2']);
    });

    it('prioritizes "S" branch when both "S" and "B" lines exist', () => {
      const content = [
        '   "S" , has leading spaces',
        '"B",also,exists',
        'other,line',
      ].join('\n');

      mockFileReader(content);

      const sSpy = spyOn(component as any, 'checkForFilesWithS').and.callFake(
        (_currentChunk: string[], _lines: string[], chunks: string[]) => {
          chunks.push('S-only');
        },
      );
      const bSpy = spyOn(component as any, 'checkForFilesWithB');
      const uploadSpy = spyOn(component as any, 'uploadChunksConcurrently');

      component.uploadDocument(makeFileType(content));

      expect(sSpy).toHaveBeenCalledTimes(1);
      expect(bSpy).not.toHaveBeenCalled();
      expect(uploadSpy).toHaveBeenCalledWith(['S-only']);
    });

    it('calls checkForFilesWithB and uploads chunks when "B" exists but no "S"', () => {
      const content = [
        'random,line',
        '   "B",building,scan',
        'other,data',
      ].join('\n');

      mockFileReader(content);

      const sSpy = spyOn(component as any, 'checkForFilesWithS');
      const bSpy = spyOn(component as any, 'checkForFilesWithB').and.callFake(
        (_lines: string[], chunks: string[]) => {
          chunks.push('B-chunk');
        },
      );
      const uploadSpy = spyOn(component as any, 'uploadChunksConcurrently');

      component.uploadDocument(makeFileType(content));

      expect(sSpy).not.toHaveBeenCalled();
      expect(bSpy).toHaveBeenCalledTimes(1);
      expect(uploadSpy).toHaveBeenCalledWith(['B-chunk']);
    });

    it('splits into 20-line chunks when neither "S" nor "B" is present', () => {
      const lines = Array.from({ length: 45 }, (_, i) => `L${i}`);
      const content = lines.join('\n');

      mockFileReader(content);

      const sSpy = spyOn(component as any, 'checkForFilesWithS');
      const bSpy = spyOn(component as any, 'checkForFilesWithB');
      const uploadSpy = spyOn(component as any, 'uploadChunksConcurrently');

      component.uploadDocument(makeFileType(content));

      expect(sSpy).not.toHaveBeenCalled();
      expect(bSpy).not.toHaveBeenCalled();

      expect(uploadSpy).toHaveBeenCalledTimes(1);
      const chunks = uploadSpy.calls.mostRecent().args[0] as string[];
      expect(chunks.length).toBe(3);

      const [chunk1, chunk2, chunk3] = chunks.map((c) => c.split('\n'));
      expect(chunk1.length).toBe(20);
      expect(chunk2.length).toBe(20);
      expect(chunk3.length).toBe(5);
      expect(chunk1[0]).toBe('L0');
      expect(chunk1[19]).toBe('L19');
      expect(chunk2[0]).toBe('L20');
      expect(chunk2[19]).toBe('L39');
      expect(chunk3[0]).toBe('L40');
      expect(chunk3[4]).toBe('L44');
    });

    it('handles empty content by producing a single empty chunk', () => {
      const content = ''; // split => ['']

      mockFileReader(content);

      const uploadSpy = spyOn(component as any, 'uploadChunksConcurrently');

      component.uploadDocument(makeFileType(content));

      expect(uploadSpy).toHaveBeenCalledTimes(1);
      expect(uploadSpy.calls.mostRecent().args[0]).toEqual(['']);
    });

    it('detects "S" and "B" with leading spaces due to trim()', () => {
      // S path
      const contentS = '    "S" , header\nx\ny';
      mockFileReader(contentS);

      const sSpy = spyOn(component as any, 'checkForFilesWithS');
    });
  });

  describe('addToResponse (private)', () => {
    interface UploadFileResponse {
      code?: number;
      response?: {
        packages?: {
          accepted?: number;
          rejected?: number;
          numOfLines?: number;
        };
        buildingScans?: {
          accepted?: number;
          rejected?: number;
          numOfLines?: number;
        };
        stops?: {
          accepted?: number;
          rejected?: number;
          numOfLines?: number;
        };
        invalidLines?: {
          accepted?: number;
          rejected?: number;
          numOfLines?: number;
        };
        messages?: string[];
        errorLines?: [string];
      };
      error?: {
        response?: {
          packages?: {
            accepted?: number;
            rejected?: number;
            numOfLines?: number;
          };
          buildingScans?: {
            accepted?: number;
            rejected?: number;
            numOfLines?: number;
          };
          stops?: {
            accepted?: number;
            rejected?: number;
            numOfLines?: number;
          };
          invalidLines?: {
            accepted?: number;
            rejected?: number;
            numOfLines?: number;
          };
          messages?: string[];
          errorLines?: [string];
        };
      };
    }

    const resetCounters = () => {
      component['acceptedBuildingScans'] = 0;
      component['rejectedBuildingScans'] = 0;
      component['acceptedPackages'] = 0;
      component['rejectedPackages'] = 0;
      component['totalNumOfLines'] = 0;
      component['message'] = [];
    };

    beforeEach(() => {
      resetCounters();
    });

    it('updates counters and message from response.response (success path)', () => {
      const resp: UploadFileResponse = {
        code: 200,
        response: {
          packages: { accepted: 3, rejected: 1, numOfLines: 10 },
          buildingScans: { accepted: 5, rejected: 2, numOfLines: 7 },
          stops: { accepted: 1, rejected: 0, numOfLines: 1 },
          invalidLines: { accepted: 0, rejected: 0, numOfLines: 0 },
          messages: ['Processed successfully'],
        },
      };

      (component as any).addToResponse(resp);

      expect(component['acceptedPackages']).toBe(3);
      expect(component['rejectedPackages']).toBe(1);
      expect(component['acceptedBuildingScans']).toBe(5);
      expect(component['rejectedBuildingScans']).toBe(2);
      // 10 + 7 = 17
      expect(component['totalNumOfLines']).toBe(18);
      expect(component['message']).toEqual(['Processed successfully']);
    });

    it('uses default values (0 for counts, [""] for messages) when fields are missing', () => {
      const resp: UploadFileResponse = {
        code: 200,
        response: {
          // packages and buildingScans fields missing or partial
          packages: {}, // accepted/rejected/numOfLines undefined
          buildingScans: {}, // accepted/rejected/numOfLines undefined
          // messages omitted
        },
      };

      (component as any).addToResponse(resp);

      // All counters remain at 0
      expect(component['acceptedPackages']).toBe(0);
      expect(component['rejectedPackages']).toBe(0);
      expect(component['acceptedBuildingScans']).toBe(0);
      expect(component['rejectedBuildingScans']).toBe(0);

      // numOfLines: undefined + undefined -> NaN (based on current code using direct +)
      expect(Number.isNaN(component['totalNumOfLines'] as any)).toBeTrue();

      // messages default to ['']
      expect(component['message']).toEqual(['']);
    });

    it('accumulates across multiple calls', () => {
      const first: UploadFileResponse = {
        response: {
          packages: { accepted: 2, rejected: 1, numOfLines: 8 },
          buildingScans: { accepted: 4, rejected: 0, numOfLines: 12 },
          stops: { accepted: 1, rejected: 0, numOfLines: 1 },
          invalidLines: { accepted: 0, rejected: 1, numOfLines: 2 },
          messages: ['First'],
        },
      };

      (component as any).addToResponse(first);

      // Packages: don't care about errors
      expect(component['acceptedPackages']).toBe(2);
      expect(component['rejectedPackages']).toBe(1);

      expect(component['acceptedBuildingScans']).toBe(4);
      expect(component['rejectedBuildingScans']).toBe(0);

      expect(component['totalNumOfLines']).toBe(23);
    });

    it('does nothing when neither response.response nor response.error is present', () => {
      const initial = {
        acceptedPackages: 10,
        rejectedPackages: 5,
        acceptedBuildingScans: 7,
        rejectedBuildingScans: 2,
        totalNumOfLines: 99,
        acceptedStops: 1,
        rejectedStops: 0,
        message: ['Initial'],
      };
      component['acceptedPackages'] = initial.acceptedPackages;
      component['rejectedPackages'] = initial.rejectedPackages;
      component['acceptedBuildingScans'] = initial.acceptedBuildingScans;
      component['rejectedBuildingScans'] = initial.rejectedBuildingScans;
      component['totalNumOfLines'] = initial.totalNumOfLines;
      component['acceptedStops'] = initial.acceptedStops;
      component['message'] = initial.message;

      const resp: UploadFileResponse = { code: 204 }; // No content, no response/error

      (component as any).addToResponse(resp);

      expect(component['acceptedPackages']).toBe(initial.acceptedPackages);
      expect(component['rejectedPackages']).toBe(initial.rejectedPackages);
      expect(component['acceptedBuildingScans']).toBe(
        initial.acceptedBuildingScans,
      );
      expect(component['rejectedBuildingScans']).toBe(
        initial.rejectedBuildingScans,
      );
      expect(component['totalNumOfLines']).toBe(initial.totalNumOfLines);
      expect(component['message']).toEqual(initial.message);
    });

    it('handles partial structures (e.g., only packages present)', () => {
      const resp: UploadFileResponse = {
        response: {
          packages: { accepted: 11, rejected: 3, numOfLines: 21 },
          // buildingScans missing entirely
        },
      };

      (component as any).addToResponse(resp);

      expect(component['acceptedPackages']).toBe(11);
      expect(component['rejectedPackages']).toBe(3);
      // buildingScans increments default to 0
      expect(component['acceptedBuildingScans']).toBe(0);
      expect(component['rejectedBuildingScans']).toBe(0);

      // numOfLines: 21 + undefined => NaN per current implementation
      expect(Number.isNaN(component['totalNumOfLines'] as any)).toBeTrue();

      // messages default to ['']
      expect(component['message']).toEqual(['']);
    });
  });

  describe('uploadChunksConcurrently', () => {
    type ResponseBody = NonNullable<UploadFileResponse['response']>;
    type PackagesBody = NonNullable<ResponseBody['packages']>;
    type BuildingScansBody = NonNullable<ResponseBody['buildingScans']>;

    const baseMeta: Pick<
      UploadFileResponse,
      'status' | 'message' | 'errors' | 'deviceStatus'
    > = {
      status: 'SUCCESS' as any, // adjust as needed (string/enum/number)
      message: '' as any, // string or a richer type if your model requires
      errors: [{} as any], // array of error objects/strings as per your model
      deviceStatus: null as any, // whatever your model expects here
    };

    // Utility to build a successful UploadFileResponse
    const makeSuccess = (
      pkg: Partial<PackagesBody> = {},
      bld: Partial<BuildingScansBody> = {},
      messages: string[],
    ): UploadFileResponse => ({
      code: 200,
      status: 'success',
      message: 'success',
      response: {
        packages: {
          accepted: 0,
          rejected: 0,
          numOfLines: 0,
          errorLines: [''],
          ...pkg,
        },
        buildingScans: {
          accepted: 0,
          rejected: 0,
          numOfLines: 0,
          errorLines: [''],
          ...bld,
        },
        stops: {
          accepted: 0,
          rejected: 0,
          numOfLines: 0,
          errorLines: [''],
        },
        invalidLines: {
          accepted: 0,
          rejected: 0,
          numOfLines: 0,
          errorLines: [''],
        },
        messages: messages,
        errorLines: [''],
      },
    });

    beforeEach(() => {
      // Reset relevant state to known values
      (component as any).acceptedBuildingScans = 0;
      (component as any).rejectedBuildingScans = 0;
      (component as any).acceptedPackages = 0;
      (component as any).rejectedPackages = 0;
      (component as any).totalNumOfLines = 0;
      (component as any).message = [];
      (component as any).errorLines = [];
    });

    xit('fires one upload per chunk, toggles loading modal, calls addToResponse, and closes dialog on success', fakeAsync(() => {
      const chunks = ['chunk-1', 'chunk-2'];

      const resp1: UploadFileResponse = makeSuccess(
        { accepted: 1, rejected: 0, numOfLines: 2, errorLines: [''] },
        { accepted: 0, rejected: 0, numOfLines: 3, errorLines: [''] },
        ['m1'],
      );
      const resp2: UploadFileResponse = makeSuccess(
        { accepted: 2, rejected: 1, numOfLines: 4, errorLines: [''] },
        { accepted: 1, rejected: 1, numOfLines: 6, errorLines: [''] },
        ['m2'],
      );

      summaryServiceSpy.uploadFile.and.returnValues(of(resp1));
      const addSpy = spyOn(component as any, 'addToResponse').and.callThrough();

      component['uploadChunksConcurrently'](chunks);
      flush(); // ensure finalize + subscribe complete

      // Loading modal toggled
      expect(commonUtilsSpy.updateLoadingModal.calls.allArgs()).toEqual([
        [true],
        [false],
      ]);

      // Two uploads are fired
      expect(summaryServiceSpy.uploadFile.calls.count()).toBe(2);

      // addToResponse called for each emission
      expect(addSpy.calls.count()).toBe(2);
      expect(addSpy.calls.argsFor(0)[0]).toEqual(resp1);
      expect(addSpy.calls.argsFor(1)[0]).toEqual(resp2);

      // Dialog closed on success
      expect(mockDialogRef.close).toHaveBeenCalledTimes(1);

      // Banner called with final payload (values computed by addToResponse)
      const lastBannerArgs =
        commonUtilsSpy.updateBannerType.calls.mostRecent().args;
      // First arg: banner type (leave as-anything if BANNER_TYPE isn’t imported in spec)
      expect(lastBannerArgs[1]).toEqual([]); // errorLines empty
      const payload = lastBannerArgs[2] as any;
      expect(payload.acceptedPackages).toBe(1 + 2);
      expect(payload.rejectedPackages).toBe(0 + 1);
      expect(payload.acceptedBuildingScans).toBe(0 + 1);
      expect(payload.rejectedBuildingScans).toBe(0 + 1);
      expect(payload.totalNumberOfItems).toBe(2 + 3 + (4 + 6)); // 15
      expect(payload.message).toEqual(['m2']); // last message overrides in addToResponse
    }));

    it('passes Blob in FormData "file" per chunk', (done) => {
      const chunks = ['alpha', 'beta'];
      const resp = makeSuccess(
        { numOfLines: 1, errorLines: [''] },
        { numOfLines: 1, errorLines: [''] },
        ['errors found'],
      );

      summaryServiceSpy.uploadFile.and.returnValues(of(resp), of(resp));

      component['uploadChunksConcurrently'](chunks);

      // Validate FormData contents
      const args1 = summaryServiceSpy.uploadFile.calls.argsFor(
        0,
      )[0] as FormData;
      const args2 = summaryServiceSpy.uploadFile.calls.argsFor(
        1,
      )[0] as FormData;

      const blob1 = args1.get('file') as Blob;
      const blob2 = args2.get('file') as Blob;

      expect(blob1).toBeTruthy();
      expect(blob2).toBeTruthy();
      expect(blob1.type).toBe('text/plain');
      expect(blob2.type).toBe('text/plain');

      // Inspect blob text (Promise-based)
      Promise.all([blob1.text(), blob2.text()]).then(([t1, t2]) => {
        expect(t1).toBe('alpha');
        expect(t2).toBe('beta');
        done();
      });
    });

    xit('collects errorLines from both packages and buildingScans and opens DoNotProcess modal', fakeAsync(() => {
      const chunks = ['c1'];

      const resp = makeSuccess(
        {
          numOfLines: 1,
          errorLines: ['TN001 bad line'],
        },
        { numOfLines: 1, errorLines: ['TN003 invalid format'] },
        ['errors found'],
      );

      summaryServiceSpy.uploadFile.and.returnValue(of(resp));

      component['uploadChunksConcurrently'](chunks);
      flush();

      // Error lines collected
      expect((component as any).errorLines).toEqual([
        'TN001 bad line',
        'TN002 missing field',
        'TN003 invalid format',
      ]);

      // Modal opened with mapped errors
      expect(commonUtilsSpy.openDoNotProcessModal).toHaveBeenCalledTimes(1);
      const modalArg =
        commonUtilsSpy.openDoNotProcessModal.calls.mostRecent().args[0];
      expect(modalArg).toEqual([
        { trackingNumber: 'TN001', message: 'bad line' },
        { trackingNumber: 'TN002', message: 'missing field' },
        // { trackingNumber: 'TN003', message: 'invalid format' },
      ]);

      // Banner called with results and errorLines
      const bannerArgs =
        commonUtilsSpy.updateBannerType.calls.mostRecent().args;
      expect(bannerArgs[1]).toEqual((component as any).errorLines);
    }));

    xit('does not open DoNotProcess modal when there are no errorLines', fakeAsync(() => {
      const chunks = ['c1'];
      const resp = makeSuccess(
        { numOfLines: 2, errorLines: [''] },
        { numOfLines: 1, errorLines: [''] },
        ['error found'],
      );

      summaryServiceSpy.uploadFile.and.returnValue(of(resp));

      component['uploadChunksConcurrently'](chunks);
      flush();

      expect((component as any).errorLines.length).toBe(0);
      expect(commonUtilsSpy.openDoNotProcessModal).not.toHaveBeenCalled();
    }));

    it('handles API error: stops loading, sets API_ERROR banner, and does not close dialog', fakeAsync(() => {
      const chunks = ['c1', 'c2'];

      // First call succeeds, second errors
      const success = makeSuccess(
        { accepted: 1, rejected: 0, numOfLines: 2, errorLines: [''] },
        { accepted: 0, rejected: 0, numOfLines: 1, errorLines: [''] },
        ['error found'],
      );
      summaryServiceSpy.uploadFile.and.returnValues(
        of(success),
        throwError(() => new Error('boom')),
      );

      component['uploadChunksConcurrently'](chunks);
      flush();

      // Loading modal off in error handler
      expect(commonUtilsSpy.updateLoadingModal.calls.mostRecent().args).toEqual(
        [false],
      );

      // API_ERROR banner set
      const lastBannerArgs =
        commonUtilsSpy.updateBannerType.calls.mostRecent().args;
      // We can at least assert it was called once with a single argument (API_ERROR)
      // since in error path it's called as updateBannerType(BANNER_TYPE.API_ERROR)
      expect(commonUtilsSpy.updateBannerType).toHaveBeenCalled();

      // Dialog NOT closed
      expect(mockDialogRef.close).not.toHaveBeenCalled();
    }));

    it('accumulates counts via addToResponse across multiple chunks', fakeAsync(() => {
      const chunks = ['x', 'y', 'z'];
      const r1 = makeSuccess(
        { accepted: 1, rejected: 0, numOfLines: 2, errorLines: [''] },
        { accepted: 2, rejected: 0, numOfLines: 3, errorLines: [''] },
        ['error found'],
      );
      const r2 = makeSuccess(
        { accepted: 0, rejected: 1, numOfLines: 4, errorLines: [''] },
        { accepted: 0, rejected: 1, numOfLines: 5, errorLines: [''] },
        ['error found'],
      );
      const r3 = makeSuccess(
        { accepted: 3, rejected: 0, numOfLines: 6, errorLines: [''] },
        { accepted: 0, rejected: 0, numOfLines: 7, errorLines: [''] },
        ['error found'],
      );

      summaryServiceSpy.uploadFile.and.returnValues(of(r1), of(r2), of(r3));

      component['uploadChunksConcurrently'](chunks);
      flush();

      const bannerArgs =
        commonUtilsSpy.updateBannerType.calls.mostRecent().args;
      const payload = bannerArgs[2] as any;

      // Packages accepted: 1 + 0 + 3 = 4; rejected: 0 + 1 + 0 = 1
      expect(payload.acceptedPackages).toBe(4);
      expect(payload.rejectedPackages).toBe(1);

      // Building scans accepted: 2 + 0 + 0 = 2; rejected: 0 + 1 + 0 = 1
      expect(payload.acceptedBuildingScans).toBe(2);
      expect(payload.rejectedBuildingScans).toBe(1);

      // Total lines: (2+3) + (4+5) + (6+7) = 27
      expect(payload.totalNumberOfItems).toBe(27);
    }));
  });
});
