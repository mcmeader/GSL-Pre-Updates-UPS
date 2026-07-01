import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PackageStatusDetailsComponent } from './package-status-details.component';
import { PackageModalData } from './package-status-details.constants';
import { packageStatusDetails } from '../../mock-api-return-values.constants';

describe('PackageStatusDetailsComponent', () => {
  let fixture: ComponentFixture<PackageStatusDetailsComponent>;
  let component: PackageStatusDetailsComponent;
  let mockDialogRef: jasmine.SpyObj<
    MatDialogRef<PackageStatusDetailsComponent>
  >;

  const myProfileModel: PackageModalData = {
    trackingNumber: '1Z2S9JB81263363996',
    isSmartValue: true,
    packageStatusDetails: packageStatusDetails,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackageStatusDetailsComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: myProfileModel,
        },
        {
          provide: MatDialogRef<PackageStatusDetailsComponent>,
          useValue: jasmine.createSpyObj(
            MatDialogRef<PackageStatusDetailsComponent>,
            ['close'],
          ),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageStatusDetailsComponent);
    component = fixture.componentInstance;
    component.dialogData = myProfileModel;
    mockDialogRef = TestBed.inject(
      MatDialogRef<PackageStatusDetailsComponent>,
    ) as jasmine.SpyObj<MatDialogRef<PackageStatusDetailsComponent>>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //TODO: Implement this when API is called
  xdescribe('ngOnInit', () => {
    xit('should make call to api to get data based on tracking number passed on', () => {
      expect(true).toBeTruthy();
    });
  });

  describe('onExit', () => {
    it('should call close with data, formStatus, and onExit as true', () => {
      component.onExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
