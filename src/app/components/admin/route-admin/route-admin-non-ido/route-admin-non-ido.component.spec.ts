import { NO_ERRORS_SCHEMA, SimpleChange, SimpleChanges } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_ADLS,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { EditAccessPointComponent } from 'src/app/components/shared/modal/edit-access-point/edit-access-point.component';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { LocationProfile } from 'src/app/core/models/admin';
import { AdlService } from 'src/app/core/services/admin/adl/adl.service';
import { RouteService } from 'src/app/core/services/admin/route/route.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RouteAdminNonIdoComponent } from './route-admin-non-ido.component';

describe('RouteAdminNonIdoComponent', () => {
  let component: RouteAdminNonIdoComponent;
  let fixture: ComponentFixture<RouteAdminNonIdoComponent>;
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, [
    'open',
    'closeAll',
  ]);
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let adlServiceSpy: jasmine.SpyObj<AdlService>;
  let routeSpy: jasmine.SpyObj<RouteService>;
  let userSpy: jasmine.SpyObj<UserService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let dialogSpyForEditAccessPointComponent: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RouteAdminNonIdoComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'filterColumnOnSelect',
            'createTableColumn',
            'createFilter',
            'exportExcel',
            'clearAllFilters',
            'searchFilter',
            'updateBannerType',
            'openWarningModal',
            'filterOutInvalidAccessPoints',
          ]),
        },
        {
          provide: AdlService,
          useValue: jasmine.createSpyObj(AdlService, ['getAllAdlsByLocation']),
        },
        {
          provide: RouteService,
          useValue: jasmine.createSpyObj(AdlService, ['deleteRoute']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(AdlService, ['getCurrentUser$']),
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RouteAdminNonIdoComponent);
    component = fixture.componentInstance;
    adlServiceSpy = TestBed.inject(AdlService) as jasmine.SpyObj<AdlService>;
    adlServiceSpy.getAllAdlsByLocation.and.returnValue(of(MOCK_ADLS));
    userSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    routeSpy = TestBed.inject(RouteService) as jasmine.SpyObj<RouteService>;
    routeSpy.deleteRoute.and.returnValue(
      of({ response: { message: 'successfully deleted' } }),
    );
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    component.routeData = {
      itemId: 'test route',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.adlData = {
      itemId: 'test adl',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.dataSource.data = MOCK_ADLS.response.adlOverview;
    component.currentLocation = {
      locationCode: 'NHLEE',
    } as LocationProfile;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () =>
        of({
          saved: true,
          data: [
            {
              description: ' Building Scan 1',
              reason: 'Reason 1',
              status: 'Status 1',
              resolution: 'Resolution 1',
              site: true,
              group: true,
            },
          ],
        }),
    } as MatDialogRef<typeof component>);

    dialogSpyForEditAccessPointComponent = TestBed.inject(
      MatDialog,
    ) as jasmine.SpyObj<MatDialog>;
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => {
        return of({ button: BUTTON_CLICK.ACCEPT });
      },
    } as MatDialogRef<WarningModalComponent, unknown>);
    dialogSpyForEditAccessPointComponent.open.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<EditAccessPointComponent>);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnchanges', () => {
    it('should fetch all data on any changes', () => {
      const data = {
        currentValue: { locationCode: 'NHLEE' },
      };

      const changes: SimpleChanges = {
        currentLocation: {
          currentValue: of(data),
          previousValue: of(data),
          firstChange: true,
        } as SimpleChange,
      };
      component.ngOnChanges(changes);
      expect(adlServiceSpy.getAllAdlsByLocation).toHaveBeenCalled();
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filters and set form controls to null when clicked', () => {
      component.clearAllFilters();
      expect(component.routeData.formControl.value).toEqual('');
      expect(component.adlData.formControl.value).toEqual('');
    });
  });

  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [component.routeData, component.adlData],
        component.dataSource,
      );
    });
  });

  describe('openEditAdl', () => {
    it('should open the edit Adl Modal and pass in the selected ADL data', () => {
      component.openEditAdl(0);
      component.dataSource.data = [MOCK_ADLS.response.adlOverview[0]];
      expect(mockDialog.open).toHaveBeenCalledWith(EditAccessPointComponent, {
        width: '56.25rem',
        height: '49rem',
        disableClose: true,
        data: {
          data: MOCK_ADLS.response.adlOverview[0].adls,
          name: MOCK_ADLS.response.adlOverview[0].loop,
        },
      });
    });
  });

  describe('removeRoute', () => {
    it("should remove selected route if route don't pickups assigned", () => {
      component.removeRoute(2);
      fixture.detectChanges();
      expect(mockDialog.open).toHaveBeenCalled();
    });
    it('should open a dialog when clicked if route has pickups assigned', () => {
      //NOTE: Items 1-3  have pickups assigned so can't be deleted.
      component.removeRoute(0);
      fixture.detectChanges();
      expect(mockDialog.open).toHaveBeenCalled();
    });
  });

  describe('exportExcel', () => {
    it('should export excel', () => {
      component.exportExcel();
      expect(commonUtilSpy.exportExcel).toHaveBeenCalled();
    });
  });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.routeData.formControl.setValue('');
      component.adlData.formControl.setValue('');
      expect(component.isFilterEnabled).toBeFalse();
    });
    it('should enable filter if any text fields are not empty', () => {
      component.routeData.formControl.setValue('');
      component.adlData.formControl.setValue('');
      const num = Math.ceil(Math.random() * 2);
      switch (num) {
        case 1:
          component.routeData.formControl.setValue('1');
          break;
        case 2:
          component.adlData.formControl.setValue('1');
          break;
      }
      expect(component.isFilterEnabled).toBeTrue();
    });
  });
});
