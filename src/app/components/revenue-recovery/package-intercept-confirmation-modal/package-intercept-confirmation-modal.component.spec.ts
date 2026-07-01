import type { MockedObject } from 'vitest';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PackageInterceptConfirmationModalComponent } from './package-intercept-confirmation-modal.component';

describe('PackageInterceptConfirmationModalComponent', () => {
  let component: PackageInterceptConfirmationModalComponent;
  let fixture: ComponentFixture<PackageInterceptConfirmationModalComponent>;
  let dialogRefSpy: MockedObject<
    MatDialogRef<PackageInterceptConfirmationModalComponent>
  >;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    dialogRefSpy = TestBed.inject(MatDialogRef) as MockedObject<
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
