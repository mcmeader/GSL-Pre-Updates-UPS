import { ScrollingModule } from '@angular/cdk/scrolling';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';

import { NgSelectModule } from '@ng-select/ng-select';
import { of } from 'rxjs';
import { BuildingScanAdmin } from 'src/app/core/models/admin';
import { BuildingScanService } from 'src/app/core/services/admin/building-scan/building-scan.service';
import { DataService } from 'src/app/core/services/data/data.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  MOCK_EXCEPTIONS,
  MOCK_USER,
} from '../../shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '../../shared/modal/warning-modal/warning-modal.component';
import { BuildingScanComponent } from './building-scan.component';
import { CONSTS, FILTER_IDS } from './building-scan.constants';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCheckbox,
  IonCol,
  IonGrid,
  IonInput,
  IonItem,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonRow,
  IonSegment,
  IonSegmentButton,
} from '@ionic/angular/standalone';

describe('BuildingScanComponent', () => {
  let component: BuildingScanComponent;
  let fixture: ComponentFixture<BuildingScanComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let buildingScanServiceSpy: jasmine.SpyObj<BuildingScanService>;
  let dataServiceSpy: jasmine.SpyObj<DataService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        BuildingScanComponent,
        ReactiveFormsModule,
        MatTableModule,
        MatCheckboxModule,
        MatIconModule,
        MatSortModule,
        MatSelectModule,
        MatProgressSpinnerModule,
        ScrollingModule,
        NgSelectModule,
        IonRow,
        IonCol,
        IonCardContent,
        IonCard,
        IonGrid,
        IonCardHeader,
        IonCheckbox,
        IonButton,
        IonSegment,
        IonLabel,
        IonSegmentButton,
        IonRadioGroup,
        IonItem,
        IonRadio,
        IonInput,
      ],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'resetCheckBoxes',
            'resetTextFields',
            'filterOptions',
            'filterColumnOnSelect',
            'createFilter',
            'clearAllFilters',
            'exportExcel',
            'searchFilter',
            'createTableColumn',
            'openWarningModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: BuildingScanService,
          useValue: jasmine.createSpyObj(BuildingScanService, [
            'getAllExceptionCodes',
            'enableDisableExceptions',
          ]),
        },
        {
          provide: DataService,
          useValue: jasmine.createSpyObj(DataService, ['setPageHeader']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuildingScanComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    buildingScanServiceSpy = TestBed.inject(
      BuildingScanService,
    ) as jasmine.SpyObj<BuildingScanService>;
    dataServiceSpy = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;

    buildingScanServiceSpy.getAllExceptionCodes.and.returnValue(
      of({ response: { exceptionCodes: MOCK_EXCEPTIONS } }),
    );

    buildingScanServiceSpy.enableDisableExceptions.and.returnValue(of());

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<WarningModalComponent, unknown>);

    component.descriptionData = {
      itemId: '1',
      ids: [],
      formControl: new FormControl(''),
    };

    component.reasonData = {
      itemId: '2',
      ids: [],
      formControl: new FormControl(''),
    };

    component.statusData = {
      itemId: '3',
      ids: [],
      formControl: new FormControl(''),
    };

    component.resolutionData = {
      itemId: '4',
      ids: [],
      formControl: new FormControl(''),
    };

    component.enabledData = {
      itemId: '5',
      ids: [],
      formControl: new FormControl(''),
    };

    component.currentUser = MOCK_USER;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should init data', () => {
      component.ngOnInit();
      expect(component.dataSource.sort).not.toBeNull();
    });

    it('should set page header on init', () => {
      component.ngOnInit();
      expect(dataServiceSpy.setPageHeader).toHaveBeenCalledWith(CONSTS.HEADER);
    });
  });

  describe('ngOnDestroy', () => {
    it('should clear page header on destroy', () => {
      component.ngOnDestroy();
      expect(dataServiceSpy.setPageHeader).toHaveBeenCalledWith('');
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.descriptionData.formControl.value).toBe('');
      expect(component.reasonData.formControl.value).toBe('');
      expect(component.statusData.formControl.value).toBe('');
      expect(component.resolutionData.formControl.value).toBe('');
      expect(component.enabledData.formControl.value).toBe('');
    });
  });

  describe('exportExcel', () => {
    it('should export excel', () => {
      component.exportExcel();
      expect(commonUtilSpy.exportExcel).toHaveBeenCalled();
    });
  });

  describe('radioGroupValue', () => {
    it('should check selected radio button value', () => {
      const event = {
        target: {
          id: 'site',
        },
      } as unknown as Event;
      component.radioGroupValue(event);
      expect(component.selectedFilter).toBe('site');
    });
  });

  describe('checkboxValueChanges', () => {
    function testWarningModalText(isSiteChecked: boolean, newValue: boolean) {
      if (isSiteChecked) {
        component.selectedFilter = FILTER_IDS.SITE;
      } else {
        component.selectedFilter = FILTER_IDS.GROUP;
      }

      const record = {
        description: 'test',
      } as BuildingScanAdmin;

      const locationText = isSiteChecked
        ? CONSTS.SITE.toLowerCase()
        : CONSTS.GROUP.toLowerCase();

      const headerText = newValue
        ? CONSTS.WARNING_MODAL.ENABLE.HEADER
        : CONSTS.WARNING_MODAL.DISABLE.HEADER;

      const bodyText = newValue
        ? CONSTS.WARNING_MODAL.ENABLE.BODY.replace('%s', locationText)
        : CONSTS.WARNING_MODAL.DISABLE.BODY.replace('%s', locationText);

      component.checkboxValueChanges(record, newValue);
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: headerText,
        body: bodyText,
        extraText: 'test',
        extraClass: 'building-scan-warning',
      });
    }

    it('should call Warning Modal with correct data when enabling with value of SITE', () => {
      testWarningModalText(true, true);
    });

    it('should call Warning Modal with correct data when enabling with value of GROUP', () => {
      testWarningModalText(false, true);
    });

    it('should call Warning Modal with correct data when disabling with value of SITE', () => {
      testWarningModalText(true, false);
    });

    it('should call Warning Modal with correct data when disabling with value of GROUP', () => {
      testWarningModalText(false, false);
    });
  });

  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [
          component.descriptionData,
          component.reasonData,
          component.statusData,
          component.resolutionData,
        ],
        component.dataSource,
        [component.enabledData],
      );
    });
  });

  describe('searchTypeChange', () => {
    it('should call search', () => {
      spyOn(component, 'search');
      component.searchTypeChange();
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('toggleMobileFilters', () => {
    it('should toggle filter panel visibility', () => {
      component.showMobileFilters = false;
      component.toggleMobileFilters();
      expect(component.showMobileFilters).toBeTrue();

      component.toggleMobileFilters();
      expect(component.showMobileFilters).toBeFalse();
    });
  });

  describe('applyMobileFilters', () => {
    it('should run search and close filter panel', () => {
      component.showMobileFilters = true;
      spyOn(component, 'search');

      component.applyMobileFilters();

      expect(component.search).toHaveBeenCalled();
      expect(component.showMobileFilters).toBeFalse();
    });
  });

  describe('clearMobileFilters', () => {
    it('should clear filters and close filter panel', () => {
      component.showMobileFilters = true;
      spyOn(component, 'clearAllFilters');

      component.clearMobileFilters();

      expect(component.clearAllFilters).toHaveBeenCalled();
      expect(component.showMobileFilters).toBeFalse();
    });
  });

  describe('activeFilterCount', () => {
    it('should count only non-empty trimmed filter values', () => {
      component.descriptionData.formControl.setValue('abc');
      component.reasonData.formControl.setValue('   ');
      component.statusData.formControl.setValue('1');
      component.resolutionData.formControl.setValue('');

      expect(component.activeFilterCount).toBe(2);
    });
  });

  describe('mobile list getters', () => {
    it('should expose filtered data and count for mobile cards', () => {
      const data = [
        { description: 'a' },
        { description: 'b' },
      ] as BuildingScanAdmin[];

      component.dataSource.filteredData = data;

      expect(component.mobileVisibleData).toBe(data);
      expect(component.mobileTotalItems).toBe(2);
    });
  });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.descriptionData.formControl.setValue('');
      component.reasonData.formControl.setValue('');
      component.statusData.formControl.setValue('');
      component.resolutionData.formControl.setValue('');
      expect(component.isFilterEnabled).toBeFalse();
    });
    it('should enable filter if any text fields are not empty', () => {
      component.descriptionData.formControl.setValue('');
      component.reasonData.formControl.setValue('');
      component.statusData.formControl.setValue('');
      component.resolutionData.formControl.setValue('');
      const num = Math.ceil(Math.random() * 4);
      switch (num) {
        case 1:
          component.descriptionData.formControl.setValue('1');
          break;
        case 2:
          component.reasonData.formControl.setValue('1');
          break;
        case 3:
          component.statusData.formControl.setValue('1');
          break;
        case 4:
          component.resolutionData.formControl.setValue('1');
          break;
      }
      expect(component.isFilterEnabled).toBeTrue();
    });
  });
});
