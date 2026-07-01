import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LocationService } from '@services/admin/location/location.service';
import { BUTTON_CLICK } from '@shared/modal/shared/exit-modal/exit-modal.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type { MockedObject } from 'vitest';
import { AddGroupComponent } from './add-group.component';

describe('AddGroupComponent', () => {
  let component: AddGroupComponent;
  let fixture: ComponentFixture<AddGroupComponent>;
  let matDialogSpy: MockedObject<MatDialog>;
  let dialogRefSpy: MockedObject<MatDialogRef<AddGroupComponent>>;
  let locationServiceSpy: MockedObject<LocationService>;
  let commonUtilSpy: MockedObject<CommonUtils>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [AddGroupComponent],
      providers: [
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, ['addLocationGroup']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'updateBannerType',
            'openExitModal',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(AddGroupComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;

    matDialogSpy.open.mockReturnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
    } as MatDialogRef<typeof component>);

    dialogRefSpy = TestBed.inject(MatDialogRef) as MockedObject<
      MatDialogRef<AddGroupComponent>
    >;

    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    locationServiceSpy.addLocationGroup.mockReturnValue(
      of({
        response: 'success',
        code: 200,
        status: 'OK',
      }),
    );
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call submit and add location group and show success banner on successful call', () => {
    component.groupForm.get('groupCode')?.setValue('');
    component.groupForm.get('description')?.setValue('');
    component.onSubmit();
    expect(locationServiceSpy.addLocationGroup).toHaveBeenCalledWith({
      code: '',
      name: '',
    });
    expect(dialogRefSpy.close).toHaveBeenCalled();
    expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
      BANNER_TYPE.API_SUCCESS,
    );
  });
  it('should call onClose and open warning modal', () => {});
});
