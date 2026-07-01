import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageInterceptConfirmationModalComponent } from './package-intercept-confirmation-modal.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('PackageInterceptConfirmationModalComponent', () => {
  let component: PackageInterceptConfirmationModalComponent;
  let fixture: ComponentFixture<PackageInterceptConfirmationModalComponent>;
  let dialogRefSpy: jasmine.SpyObj<
    MatDialogRef<PackageInterceptConfirmationModalComponent>
  >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackageInterceptConfirmationModalComponent],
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

    fixture = TestBed.createComponent(
      PackageInterceptConfirmationModalComponent,
    );
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<PackageInterceptConfirmationModalComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call submit', () => {
    component.submit();
    expect(dialogRefSpy.close).toHaveBeenCalledWith('yes');
  });
  it('should call close ', () => {
    component.close();
    expect(dialogRefSpy.close).toHaveBeenCalledWith('no');
  });
});
