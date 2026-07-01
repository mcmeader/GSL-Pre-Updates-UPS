import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import type { TableColumn } from '@common-models/table-column.model';
import { LoadTransferService } from '@services/customer/load-transfer/load-transfer.service';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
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
  let dialogSpy: MockedObject<MatDialog>;
  let loadTransferServiceSpy: MockedObject<LoadTransferService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of({ data: MOCK_TABLE_CONST[0] }),
    } as MatDialogRef<typeof component>);

    loadTransferServiceSpy = TestBed.inject(
      LoadTransferService,
    ) as MockedObject<LoadTransferService>;

    loadTransferServiceSpy.getLoads.mockReturnValue(
      of(MOCK_GET_TRANSFER_LOAD_RESPONSE),
    );
    loadTransferServiceSpy.processLoads.mockReturnValue(
      of(MOCK_PROCESS_TRANSFER_LOAD_RESPONSE),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call the service to populate the table', () => {
      vi.spyOn(component, 'initForm');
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
      vi.spyOn(component, 'search');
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
