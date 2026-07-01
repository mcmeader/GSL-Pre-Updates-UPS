import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { LoadTransferService } from 'src/app/core/services/customer/load-transfer/load-transfer.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { LoadTransferComponent } from './load-transfer.component';
import {
  ColumnIds,
  MOCK_GET_TRANSFER_LOAD_RESPONSE,
  MOCK_PROCESS_TRANSFER_LOAD_RESPONSE,
  MOCK_TABLE_CONST,
} from './load-transfer.constants';
import { TransferUldComponent } from './transfer-uld/transfer-uld.component';

describe('LoadTransferComponent', () => {
  let component: LoadTransferComponent;
  let fixture: ComponentFixture<LoadTransferComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let loadTransferServiceSpy: jasmine.SpyObj<LoadTransferService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LoadTransferComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: LoadTransferService,
          useValue: jasmine.createSpyObj(LoadTransferService, [
            'getLoads',
            'processLoads',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'searchFilter',
            'getFormattedDate',
            'updateBannerType',
          ]),
        },
        provideNativeDateAdapter(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadTransferComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({ data: MOCK_TABLE_CONST[0] }),
    } as MatDialogRef<typeof component>);

    loadTransferServiceSpy = TestBed.inject(
      LoadTransferService,
    ) as jasmine.SpyObj<LoadTransferService>;

    loadTransferServiceSpy.getLoads.and.returnValue(
      of(MOCK_GET_TRANSFER_LOAD_RESPONSE),
    );
    loadTransferServiceSpy.processLoads.and.returnValue(
      of(MOCK_PROCESS_TRANSFER_LOAD_RESPONSE),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call the service to populate the table', () => {
      spyOn(component, 'initForm');
      component.ngOnInit();
      expect(component.initForm).toHaveBeenCalled();
    });
  });

  // describe('search', () => {
  //   it('should search for given string', () => {
  //     component.submit();
  //     fixture.detectChanges();
  //     component.search();
  //     expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
  //   });
  // });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change', () => {
      const field: TableColumn = {
        itemId: ColumnIds.EQUIPMENT_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('transferUld', () => {
    it('should open Transfer Uld modal with correct options', () => {
      component.transferUld(MOCK_TABLE_CONST[0]);
      expect(dialogSpy.open).toHaveBeenCalledWith(TransferUldComponent, {
        width: '41.56rem',
        disableClose: true,
        data: MOCK_TABLE_CONST[0],
      });
    });
  });
});
