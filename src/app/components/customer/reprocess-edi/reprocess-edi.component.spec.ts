import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { EdiService } from 'src/app/core/services/customer/edi/edi.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { EditEdiComponent } from './edit-edi/edit-edi.component';
import { ReprocessEdiComponent } from './reprocess-edi.component';
import {
  ColumnIds,
  MOCK_EDIT_EDI_RESPONSE,
  MOCK_GET_EDI_RESPONSE,
  MOCK_TABLE_CONST,
} from './reprocess-edi.constants';

import { UserService } from 'src/app/core/services/admin/user/user.service';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';

describe('ReprocessEdiComponent', () => {
  let component: ReprocessEdiComponent;
  let fixture: ComponentFixture<ReprocessEdiComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let ediServiceSpy: jasmine.SpyObj<EdiService>;
  let serviceProviderSpy: jasmine.SpyObj<RuntimeServiceProvider>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReprocessEdiComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: EdiService,
          useValue: jasmine.createSpyObj(EdiService, ['getEDIs', 'editEDI']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReprocessEdiComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as jasmine.SpyObj<RuntimeServiceProvider>;
    serviceProviderSpy.getService.and.returnValue(of(userServiceSpy));
    ediServiceSpy = TestBed.inject(EdiService) as jasmine.SpyObj<EdiService>;
    ediServiceSpy.getEDIs.and.returnValue(of(MOCK_GET_EDI_RESPONSE));
    ediServiceSpy.editEDI.and.returnValue(of(MOCK_EDIT_EDI_RESPONSE));
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call the edi service to update table', () => {
      component.ngOnInit();
      expect(ediServiceSpy.getEDIs).toHaveBeenCalled();
    });
  });
  describe('search', () => {
    it('should search for given string', () => {
      spyOn(commonUtilSpy, 'searchFilter');
      component.search();

      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown ORIGIN_SORT options change', () => {
      const field: TableColumn = {
        itemId: ColumnIds.ORIGIN_SORT,
        ids: [{ id: 'Sunrise - S', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown DESTINATION_SORT options change', () => {
      const field: TableColumn = {
        itemId: ColumnIds.DESTINATION_SORT,
        ids: [{ id: 'Twilight - T', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('editEDI', () => {
    it('should open edit EDI modal with correct options', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ ...MOCK_TABLE_CONST[0] }),
      } as MatDialogRef<typeof component>);
      component.editEDI(MOCK_TABLE_CONST[0], 0);
      expect(dialogSpy.open).toHaveBeenCalledWith(EditEdiComponent, {
        width: '25.63rem',
        disableClose: true,
        data: MOCK_TABLE_CONST[0],
      });
    });
  });
});
