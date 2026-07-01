import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { AddGroupComponent } from './add-group.component';

describe('AddGroupComponent', () => {
  let component: AddGroupComponent;
  let fixture: ComponentFixture<AddGroupComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<AddGroupComponent>>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddGroupComponent],
      schemas: [NO_ERRORS_SCHEMA],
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
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
    } as MatDialogRef<typeof component>);

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<AddGroupComponent>
    >;

    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.addLocationGroup.and.returnValue(
      of({
        response: 'success',
        code: 200,
        status: 'OK',
      }),
    );
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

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
