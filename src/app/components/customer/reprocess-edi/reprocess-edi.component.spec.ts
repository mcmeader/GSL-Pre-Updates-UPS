import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { FormControl } from '@angular/forms';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import type { TableColumn } from '@common-models/table-column.model';
import { EdiService } from '@services/customer/edi/edi.service';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { EditEdiComponent } from './edit-edi/edit-edi.component';
import { ReprocessEdiComponent } from './reprocess-edi.component';
import {
  ColumnIds,
  MOCK_EDIT_EDI_RESPONSE,
  MOCK_GET_EDI_RESPONSE,
  MOCK_TABLE_CONST,
} from './reprocess-edi.constants';

import { UserService } from '@services/admin/user/user.service';
import { MOCK_USER } from '@shared/mock-api-return-values.constants';

describe('ReprocessEdiComponent', () => {
  let component: ReprocessEdiComponent;
  let fixture: ComponentFixture<ReprocessEdiComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let dialogSpy: MockedObject<MatDialog>;
  let ediServiceSpy: MockedObject<EdiService>;
  let serviceProviderSpy: MockedObject<RuntimeServiceProvider>;
  let userServiceSpy: MockedObject<UserService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    userServiceSpy = TestBed.inject(UserService) as MockedObject<UserService>;

    userServiceSpy.getCurrentUser$.mockReturnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as MockedObject<RuntimeServiceProvider>;
    serviceProviderSpy.getService.mockReturnValue(of(userServiceSpy));
    ediServiceSpy = TestBed.inject(EdiService) as MockedObject<EdiService>;
    ediServiceSpy.getEDIs.mockReturnValue(of(MOCK_GET_EDI_RESPONSE));
    ediServiceSpy.editEDI.mockReturnValue(of(MOCK_EDIT_EDI_RESPONSE));
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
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
      vi.spyOn(commonUtilSpy, 'searchFilter');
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
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown DESTINATION_SORT options change', () => {
      const field: TableColumn = {
        itemId: ColumnIds.DESTINATION_SORT,
        ids: [{ id: 'Twilight - T', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('editEDI', () => {
    it('should open edit EDI modal with correct options', () => {
      dialogSpy.open.mockReturnValue({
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
