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
import { EndScanSuccessfulModalComponent } from './end-scan-successful-modal.component';

describe('EndScanSuccessfulModalComponent', () => {
  let component: EndScanSuccessfulModalComponent;
  let fixture: ComponentFixture<EndScanSuccessfulModalComponent>;
  let dialogRefSpy: jasmine.SpyObj<
    MatDialogRef<EndScanSuccessfulModalComponent>
  >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EndScanSuccessfulModalComponent],
      imports: [],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EndScanSuccessfulModalComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<EndScanSuccessfulModalComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should close modal and remove data from table', () => {
    component.ok();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });
});
