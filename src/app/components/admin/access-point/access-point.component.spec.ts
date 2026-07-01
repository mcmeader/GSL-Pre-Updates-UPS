import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { of } from 'rxjs';
import { AdlDetails } from 'src/app/core/models/admin/adl.model';
import { AdlService } from 'src/app/core/services/admin/adl/adl.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { EditAccessPointComponent } from '../../shared/modal/edit-access-point/edit-access-point.component';
import { SharedModule } from '../../shared/shared.module';
import { AdminModule } from '../admin.module';
import { AccessPointComponent } from './access-point.component';
import {
  MOCK_ADL_RETURN,
  MOCK_EXPANDED_TABLE_CONSTS,
  MOCK_TABLE_CONSTS,
} from './access-point.test.constants';

describe('AccessPointComponent', () => {
  let component: AccessPointComponent;
  let fixture: ComponentFixture<AccessPointComponent>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let adlServiceSpy: jasmine.SpyObj<AdlService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AccessPointComponent,
        IonRow,
        IonCol,
        SharedModule,
        AdminModule,
        MatTableModule,
      ],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'createFilter',
            'exportExcel',
            'filterColumnOnSelect',
            'filterOptions',
            'updateLoadingModal',
            'lockUpdateLoadingModal',
            'convertStatus',
            'filterOutInvalidAccessPoints',
          ]),
        },
        {
          provide: AdlService,
          useValue: jasmine.createSpyObj(AdlService, ['getAllADlDetails']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccessPointComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_EXPANDED_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    adlServiceSpy = TestBed.inject(AdlService) as jasmine.SpyObj<AdlService>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    adlServiceSpy.getAllADlDetails.and.returnValue(
      of({
        response: {
          adlDetails: MOCK_ADL_RETURN,
        },
      }),
    );
    mockDialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    mockDialog.open.and.returnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<typeof component>);
    commonUtilSpy.filterOutInvalidAccessPoints.and.callThrough();
    component.accessPointDetail = MOCK_TABLE_CONSTS;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  xdescribe('ngOnInit', () => {
    it('should properly load data into correct columns and parse them correctly', () => {
      component.ngOnInit();
      expect(component.dataSource.data[0]?.uapPublicId).toEqual(
        MOCK_ADL_RETURN[0].adls[0].uapPublicId,
      );
      expect(component.dataSource.data[0].hoursOfOperation).toEqual([
        {
          day: 'Su',
          value: true,
        },
        { day: 'Mo', value: false },
        { day: 'Tu', value: false },
        { day: 'We', value: false },
        { day: 'Th', value: false },
        { day: 'Fr', value: false },
        { day: 'Sa', value: false },
      ]);
      expect(component.dataSource.data[0].city).toEqual(
        MOCK_ADL_RETURN[0].adls[0].city,
      );
      expect(component.dataSource.data[0].phoneNumber).toEqual('201-828-4772');
      expect(component.dataSource.data[0].uapStatus).toEqual('ACTIVE');
    });
  });

  describe('getRouteIdText', () => {
    it('should return an empty string if displayLoop field is false', () => {
      const index = Math.floor(
        Math.random() * (MOCK_EXPANDED_TABLE_CONSTS.length - 1),
      );
      const tableRow = { ...MOCK_EXPANDED_TABLE_CONSTS[index] };
      const event = {
        accessPointDetail: component.accessPointDetail,
      } as unknown as AdlDetails[];
      tableRow.displayLoop = false;
      expect(component.getRouteIdText(tableRow, event)).toBe('');
    });
  });

  xdescribe('editAccessPoint', () => {
    it('should open Edit Access Point component with correct width and pass in the correct data', () => {
      const index = Math.floor(Math.random() * (MOCK_TABLE_CONSTS.length - 1));
      component.editAccessPoint(index);
      expect(mockDialog.open).toHaveBeenCalledWith(EditAccessPointComponent, {
        minWidth: '56.25rem',
        minHeight: '36.125rem',
        disableClose: true,
        data: {
          data: component.accessPointDetail[index].adls,
          name: component.accessPointDetail[index].loop,
        },
      });
    });
  });

  xdescribe('openAdlSummary', () => {
    it('should get data from clicked ADL and then split it and open modal', () => {
      const index = Math.floor(Math.random() * (MOCK_TABLE_CONSTS.length - 1));
      const adlIndex = Math.floor(
        Math.random() * (MOCK_TABLE_CONSTS[index].adls.length - 1),
      );
      component.openAdlSummary(
        MOCK_TABLE_CONSTS[index].loop,
        MOCK_TABLE_CONSTS[index].adls[adlIndex].uapPublicId,
        index,
      );
      expect(mockDialog.open).toHaveBeenCalledWith(EditAccessPointComponent, {
        minWidth: '56.25rem',
        minHeight: '36.125rem',
        disableClose: true,
        data: {
          data: component.accessPointDetail[index].adls,
          name: component.accessPointDetail[index].loop,
        },
      });
    });
  });

  describe('search', () => {
    it('should set the datasource filter to the input string and recalculate showRouteID', () => {
      component.dataSource.data = MOCK_EXPANDED_TABLE_CONSTS;
      const value1 = { ...MOCK_EXPANDED_TABLE_CONSTS[0] };
      value1.displayLoop = true;
      component.search('CHA');
      expect(component.dataSource.filteredData).toEqual([value1]);
    });

    it('should show no results when filters not applicable', () => {
      component.search('DFSD');
      expect(component.dataSource.filteredData).toEqual([]);
    });
  });

  describe('getRowSpan', () => {
    it('should return 0 if displayLoop is false', () => {
      const index = Math.floor(
        Math.random() * (MOCK_EXPANDED_TABLE_CONSTS.length - 1),
      );
      const value = { ...MOCK_EXPANDED_TABLE_CONSTS[index] };
      value.displayLoop = false;
      expect(component.getRowSpan(value)).toEqual(0);
    });
    it('should return length of number of values in id if displayLoop is true', () => {
      component.dataSource.data = MOCK_EXPANDED_TABLE_CONSTS;
      const value = { ...MOCK_EXPANDED_TABLE_CONSTS[1] };
      value.displayLoop = true;
      expect(component.getRowSpan(value)).toEqual(2);
    });
  });

  describe('exportExcel', () => {
    it('should export excel', () => {
      component.exportExcel();
      expect(commonUtilSpy.exportExcel).toHaveBeenCalled();
    });
  });

  describe('convertAvailability', () => {
    it('should convert Availability for all days', () => {
      const availability =
        '7,10,00:00:00,23:55:00,01,2023-09-28,10,00:00:00,23:55:00,02,2023-09-28,10,00:00:00,23:55:00,03,2023-09-28,10,00:00:00,23:55:00,04,2023-09-28,10,00:00:00,23:55:00,05,2023-09-28,10,00:00:00,23:55:00,06,2023-09-28,10,00:00:00,23:55:00,07,2023-09-28,';
      const result = component.convertAvailability(availability);
      expect(result[0].value).toBe(true);
      expect(result[1].value).toBe(true);
      expect(result[2].value).toBe(true);
      expect(result[3].value).toBe(true);
      expect(result[4].value).toBe(true);
      expect(result[5].value).toBe(true);
      expect(result[6].value).toBe(true);
    });
  });

  describe('openAdlSummary', () => {
    it('should open up the adl summary popup', () => {
      component.accessPointDetail = MOCK_TABLE_CONSTS;
      fixture.detectChanges();
      component.openAdlSummary('001', '24778746', 123);

      expect(mockDialog.open).toHaveBeenCalled();
    });

    describe('divideDataPerCard', () => {
      it('should divide data per each card for empty values', () => {
        MOCK_TABLE_CONSTS[0].adls[0].streetNumber = null;
        MOCK_TABLE_CONSTS[0].adls[0].streetType = null;
        MOCK_TABLE_CONSTS[0].adls[0].streetName = '';
        MOCK_TABLE_CONSTS[0].adls[0].province = null;
        MOCK_TABLE_CONSTS[0].adls[0].country = null;

        component.accessPointDetail = MOCK_TABLE_CONSTS;
        component.openAdlSummary('001', '24778746', 123);
        const result = component.divideDataPerCard(
          MOCK_TABLE_CONSTS[0].adls[0],
        );

        expect(result.firstCardData.streetName).toBe('   ');
        expect(result.firstCardData.province).toBe('');
        expect(result.firstCardData.country).toBe('');
      });
    });
  });
});
