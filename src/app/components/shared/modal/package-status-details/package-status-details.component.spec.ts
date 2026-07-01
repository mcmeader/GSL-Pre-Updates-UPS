import type { MockedObject } from 'vitest';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { packageStatusDetails } from '../../mock-api-return-values.constants';
import { PackageStatusDetailsComponent } from './package-status-details.component';
import type { PackageModalData } from './package-status-details.constants';

describe('PackageStatusDetailsComponent', () => {
  let fixture: ComponentFixture<PackageStatusDetailsComponent>;
  let component: PackageStatusDetailsComponent;
  let mockDialogRef: MockedObject<MatDialogRef<PackageStatusDetailsComponent>>;

  const myProfileModel: PackageModalData = {
    trackingNumber: '1Z2S9JB81263363996',
    isSmartValue: true,
    packageStatusDetails: packageStatusDetails,
  };

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [PackageStatusDetailsComponent],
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
    ) as MockedObject<MatDialogRef<PackageStatusDetailsComponent>>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //TODO: Implement this when API is called
  describe.skip('ngOnInit', () => {
    it.skip('should make call to api to get data based on tracking number passed on', () => {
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
