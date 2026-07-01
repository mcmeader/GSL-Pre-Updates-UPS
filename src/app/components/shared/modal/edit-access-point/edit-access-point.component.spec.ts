import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { AdlService } from 'src/app/core/services/admin/adl/adl.service';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '../../mock-api-return-values.constants';
import { BUTTON_CLICK } from '../exit-modal/exit-modal.constants';
import { EditAccessPointComponent } from './edit-access-point.component';

describe('EditAccessPointComponent', () => {
  let component: EditAccessPointComponent;
  let fixture: ComponentFixture<EditAccessPointComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<typeof component>>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let adlServiceSpy: jasmine.SpyObj<AdlService>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditAccessPointComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: '1',
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, [
            'close',
            'afterClosed',
          ]),
        },
        {
          provide: AdlService,
          useValue: jasmine.createSpyObj(AdlService, [
            'editAdls',
            'getUAPLocations',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'openExitModal',
            'filterOutInvalidAccessPoints',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentLocation$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditAccessPointComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: 'accept' }),
    } as MatDialogRef<typeof component>);
    matDialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<typeof component>
    >;
    matDialogRefSpy.close.and.stub();
    matDialogRefSpy.afterClosed.and.callThrough();
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilSpy.filterOutInvalidAccessPoints.and.callFake((x) => x);
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    adlServiceSpy = TestBed.inject(AdlService) as jasmine.SpyObj<AdlService>;
    adlServiceSpy.editAdls.and.returnValue(of());
    adlServiceSpy.getUAPLocations.and.returnValue(
      of({
        response: {
          uapLocations: [
            {
              uapPublicId: '3',
              name: 'Available C',
              code: '',
              uapStatus: '',
            },
            {
              uapPublicId: '4',
              name: 'Available D',
              code: '',
              uapStatus: '',
            },
          ],
        },
      }),
    );
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({
        location: MOCK_LOCATION_PROFILE,
        groupCode: 'TEST',
      }),
    );
    component.data = {
      name: 'test',
      data: [
        {
          uapPublicId: '10',
          name: 'X',
          code: '',
          uapStatus: '',
        },
      ],
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize and load assigned + available routes', () => {
      component.ngOnInit();

      expect(component.location).toEqual('TEST');
      expect(component.assignedRoutesData.length).toBe(1);
      expect(component.availableRoutesData.length).toBe(2);
      expect(adlServiceSpy.getUAPLocations).toHaveBeenCalledWith('TEST');
    });
  });

  describe('onSubmit', () => {
    it('should call editAdls() and close dialog on submit', () => {
      component.location = 'LOC1';

      // Populate totalRoutesData to simulate user changes
      component.totalRoutesData = [
        {
          data: {
            uapPublicId: '3',
            name: 'Available C',
            code: '',
            uapStatus: '',
          },
          selected: true,
        },
      ];

      adlServiceSpy.editAdls.and.returnValue(of());

      component.onSubmit();

      expect(adlServiceSpy.editAdls).toHaveBeenCalled();
      expect(matDialogRefSpy.close).toHaveBeenCalledWith(BUTTON_CLICK.ACCEPT);
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_SUCCESS,
      );
    });
  });

  describe('onClose', () => {
    it('should open exit modal with correct data', () => {
      component.touched = true;

      component.onClose();

      expect(commonUtilSpy.openExitModal).toHaveBeenCalled();
    });
  });

  describe('handleUpdateSubmit', () => {
    it('should update submitButtonVisible on handleUpdateSubmit()', () => {
      component.handleUpdateSubmit(true);
      expect(component.submitButtonVisible).toBeTrue();
    });
  });

  describe('handleUpdateAssignedValues', () => {
    it('should update assigned values & mark touched on handleUpdateAssignedValues()', () => {
      const mockData = [
        {
          data: {
            uapPublicId: '10',
            name: 'X',
            code: '',
            uapStatus: '',
          },
          selected: false,
        },
      ];

      component.handleUpdateAssignedValues(mockData);

      expect(component.touched).toBeTrue();
      expect(component.totalRoutesData).toEqual(mockData);
    });
  });
});
