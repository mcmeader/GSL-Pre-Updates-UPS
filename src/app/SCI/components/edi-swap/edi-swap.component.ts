import type { AfterViewInit, OnInit } from '@angular/core';
import { Component, DestroyRef, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import type {
  EdiSwap,
  GetAllEdiSwapsResponse,
} from '@sci-model/edi-swap.model';
import { FileUploadComponent } from '@shared/modal/file-upload/file-upload.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { TableDropdownStatusComponent } from '@table-components/table-dropdown-status/table-dropdown-status.component';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TableHeaderComponent } from '@table-components/table-header/table-header.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { BehaviorSubject, filter, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { EdiSwapService } from '../../core/service/edi-swap.service';
import { AddEditSwapComponent } from '../shared/add-edit-swap/add-edit-swap.component';
import type { SwapData } from '../shared/add-edit-swap/add-edit-swap.constants';
import {
  ColumnIds,
  ColumnText,
  CONSTANTS,
  EXCEL_HEADERS,
  FILE_NAME,
  REVERSE_SERVICE_CODE_MAP,
  REVERSE_SORT_INDICATOR_MAP,
  SERVICE_CODE_MAP,
  SORT_INDICATOR_MAP,
} from './edi-swap.constants';

@Component({
  selector: 'app-edi-swap',
  imports: [
    FormsModule,
    MatRadioModule,
    MatTableModule,
    NoResultsFoundComponent,
    TableDropdownStatusComponent,
    TableHeaderComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './edi-swap.component.html',
  styleUrl: './edi-swap.component.scss',
})
export class EdiSwapComponent implements OnInit, AfterViewInit {
  readonly commonUtils = inject(CommonUtils);
  readonly commonPopupUtils = inject(CommonPopupUtils);
  readonly dialog = inject(MatDialog);
  private readonly destroy = inject(DestroyRef);
  private readonly ediSwapService = inject(EdiSwapService);

  readonly COLUMNTEXT = ColumnText;
  readonly CONSTANTS = CONSTANTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  activeDropDown: Items[] = [];
  dataSource = new MatTableDataSource<EdiSwap>();
  destSortDropDown: Items[] = [];
  dropdownOpen = [
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ];
  origSortDropDown: Items[] = [];
  selectedEdi: EdiSwap | null = null;
  serviceDropDown: Items[] = [];
  swapServiceDropDown: Items[] = [];
  swapSortDropDown: Items[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  activeData = this.commonUtils.createTableColumn(ColumnIds.ACTIVE);
  destSlicData = this.commonUtils.createTableColumn(ColumnIds.DEST_SLIC);
  destSortData = this.commonUtils.createTableColumn(ColumnIds.DEST_SORT);
  effectiveData = this.commonUtils.createTableColumn(ColumnIds.EFFECTIVE);
  expiresData = this.commonUtils.createTableColumn(ColumnIds.EXPIRES);
  friData = this.commonUtils.createTableColumn(ColumnIds.FRI);
  friLcdData = this.commonUtils.createTableColumn(ColumnIds.FRI_LCD);
  idData = this.commonUtils.createTableColumn(ColumnIds.ID);
  monData = this.commonUtils.createTableColumn(ColumnIds.MON);
  monLcdData = this.commonUtils.createTableColumn(ColumnIds.MON_LCD);
  nameData = this.commonUtils.createTableColumn(ColumnIds.NAME);
  origCodeData = this.commonUtils.createTableColumn(ColumnIds.ORIG_CODE);
  origSortData = this.commonUtils.createTableColumn(ColumnIds.ORIG_SORT);
  satData = this.commonUtils.createTableColumn(ColumnIds.SAT);
  satLcdData = this.commonUtils.createTableColumn(ColumnIds.SAT_LCD);
  serviceData = this.commonUtils.createTableColumn(ColumnIds.SERVICE);
  sunData = this.commonUtils.createTableColumn(ColumnIds.SUN);
  sunLcdData = this.commonUtils.createTableColumn(ColumnIds.SUN_LCD);
  swapPkgLocRoleData = this.commonUtils.createTableColumn(
    ColumnIds.SWAP_PKG_LOC_ROLE,
  );
  swapServiceData = this.commonUtils.createTableColumn(ColumnIds.SWAP_SERVICE);
  swapSlicData = this.commonUtils.createTableColumn(ColumnIds.SWAP_SLIC);
  swapSortData = this.commonUtils.createTableColumn(ColumnIds.SWAP_SORT);
  thuData = this.commonUtils.createTableColumn(ColumnIds.THU);
  thuLcdData = this.commonUtils.createTableColumn(ColumnIds.THU_LCD);
  tueData = this.commonUtils.createTableColumn(ColumnIds.TUE);
  tueLcdData = this.commonUtils.createTableColumn(ColumnIds.TUE_LCD);
  wedData = this.commonUtils.createTableColumn(ColumnIds.WED);
  wedLcdData = this.commonUtils.createTableColumn(ColumnIds.WED_LCD);

  ngOnInit(): void {
    this.getEdiSwapConfiguration();
  }

  ngAfterViewInit() {
    this.dataSource.filterPredicate = this.commonUtils.createFilter();
  }

  getEdiSwapConfiguration() {
    this.ediSwapService
      .getEdiSwap()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((response) => {
          this.dataSource.data = this.mapEdiSwapData(response);
        }),
      )
      .subscribe();
  }

  mapEdiSwapData(data: GetAllEdiSwapsResponse): any[] {
    const transformedData = data.response.listOfEdiSwap.map((item: any) => ({
      ...item,
      active: item.active ? 'Y' : 'N',
      origSort: SORT_INDICATOR_MAP[item.origSort] || item.origSort,
      destSort: SORT_INDICATOR_MAP[item.destSort] || item.destSort,
      swapSort: SORT_INDICATOR_MAP[item.swapSort] || item.swapSort,
      service: SERVICE_CODE_MAP[item.service] || item.service,
      swapService: SERVICE_CODE_MAP[item.swapService] || item.swapService,
    }));

    this.dataSource.data = transformedData;

    this.activeDropDown = this.createDropdown(transformedData, 'active');
    this.origSortDropDown = this.createDropdown(transformedData, 'origSort');
    this.destSortDropDown = this.createDropdown(transformedData, 'destSort');
    this.serviceDropDown = this.createDropdown(transformedData, 'service');
    this.swapSortDropDown = this.createDropdown(transformedData, 'swapSort');
    this.swapServiceDropDown = this.createDropdown(
      transformedData,
      'swapService',
    );

    return transformedData;
  }

  private createDropdown(data: any[], key: string): any[] {
    const uniqueValues = [...new Set(data.map((item) => item[key]))];
    return uniqueValues.map((val) => ({
      id: val,
      selected: true,
    }));
  }

  addEdi() {
    this.dialog
      .open(AddEditSwapComponent, {
        width: '50rem',
        height: '47.5rem',
        disableClose: true,
        data: { edit: false, isEdi: true },
      })
      .afterClosed()
      .pipe(take(1))
      .subscribe((data) => {
        if (data) {
          this.ediSwapService
            .addEdiSwap(data)
            .pipe(
              take(1),
              filter((val) => !!val),
            )
            .subscribe(() => {
              this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
              setTimeout(() => {
                this.getEdiSwapConfiguration();
              }, 500);
            });
        }
      });
  }

  editEdi() {
    const isString = (val: any): val is string => typeof val === 'string';
    if (this.selectedEdi) {
      const selected = { ...this.selectedEdi };

      if (isString(selected.active)) {
        selected.active = selected.active === 'Y';
      }

      selected.origSort =
        REVERSE_SORT_INDICATOR_MAP[selected.origSort] || selected.origSort;
      selected.destSort =
        REVERSE_SORT_INDICATOR_MAP[selected.destSort] || selected.destSort;
      selected.swapSort =
        REVERSE_SORT_INDICATOR_MAP[selected.swapSort] || selected.swapSort;
      selected.service =
        REVERSE_SERVICE_CODE_MAP[selected.service] || selected.service;
      selected.swapService =
        REVERSE_SERVICE_CODE_MAP[selected.swapService] || selected.swapService;

      const dialogRef = this.dialog.open(AddEditSwapComponent, {
        width: '50rem',
        height: '47.5rem',
        disableClose: true,
        data: { edit: true, isEdi: true, val: selected } as SwapData,
      });
      dialogRef
        .afterClosed()
        .pipe(
          take(1),
          filter((val) => !!val),
        )
        .subscribe((data: EdiSwap) => {
          if (data) {
            this.ediSwapService
              .editEdiSwap(data)
              .pipe(take(1))
              .subscribe(() => {
                this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
                setTimeout(() => {
                  this.getEdiSwapConfiguration();
                }, 500);
              });
          }
        });
    }
  }

  deleteEdi() {
    if (this.selectedEdi?.id) {
      this.commonPopupUtils
        .openWarningModal({
          header: this.CONSTANTS.WARNING_MODAL.HEADER,
          body: this.CONSTANTS.WARNING_MODAL.BODY,
          extraText: this.selectedEdi?.name,
        })
        .afterClosed()
        .subscribe((resp) => {
          if (resp?.button === BUTTON_CLICK.ACCEPT) {
            this.ediSwapService
              .deleteEdi(this.selectedEdi!.id)
              .pipe(take(1))
              .subscribe((res) => {
                if (res.code === 200) {
                  this.getEdiSwapConfiguration();
                  this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
                }
              });
          }
        });
    }
  }

  uploadSwap() {
    this.dialog
      .open(FileUploadComponent, {
        disableClose: true,
        data: { sci: true },
      })
      .afterClosed()
      .subscribe((file: File) => {
        if (!file) {
          return;
        }
        this.ediSwapService
          .uploadSwap(file)
          .pipe(
            takeUntilDestroyed(this.destroy),
            map((response) => {
              if (response.code === 200) {
                this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
                this.getEdiSwapConfiguration();
              }
            }),
          )
          .subscribe();
      });
  }

  saveTemplate() {
    const base64Data = `data:application/vnd.ms-excel;base64, ${CONSTANTS.FILE}`; // truncated for brevity

    const link = document.createElement('a');
    link.href = base64Data;
    link.download = 'EDI_swap_template.xls';
    link.click();
    this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
  }

  exportExcel() {
    const filteredData = this.dataSource.filteredData.map((item) => {
      const {
        id,
        active,
        effective,
        expires,
        name,
        mon,
        tue,
        wed,
        thu,
        fri,
        sat,
        sun,
        origCode,
        origSort,
        destSlic,
        destSort,
        service,
        swapSlic,
        swapSort,
        swapService,
        monLcd,
        tueLcd,
        wedLcd,
        thuLcd,
        friLcd,
        satLcd,
        sunLcd,
      } = item;

      const reverseBool = (val: any) => (val === 'Y' ? true : false);

      return {
        id,
        name,
        active: reverseBool(active),
        effective,
        expires,
        mon,
        tue,
        wed,
        thu,
        fri,
        sat,
        sun,
        origCode,
        origSort: REVERSE_SORT_INDICATOR_MAP[origSort] || origSort,
        destSlic,
        destSort: REVERSE_SORT_INDICATOR_MAP[destSort] || destSort,
        service: REVERSE_SERVICE_CODE_MAP[service] || service,
        swapSlic,
        swapSort: REVERSE_SORT_INDICATOR_MAP[swapSort] || swapSort,
        swapService: REVERSE_SERVICE_CODE_MAP[swapService] || swapService,
        monLcd,
        tueLcd,
        wedLcd,
        thuLcd,
        friLcd,
        satLcd,
        sunLcd,
      };
    });

    this.commonUtils.exportExcel(EXCEL_HEADERS, FILE_NAME, filteredData);
  }

  onStatusChangeForDropdowns(
    $event: string | boolean | unknown[],
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [
        this.idData,
        this.nameData,
        this.effectiveData,
        this.expiresData,
        this.origCodeData,
        this.origSortData,
        this.destSlicData,
        this.swapSlicData,
        this.swapPkgLocRoleData,
        this.monLcdData,
        this.tueLcdData,
        this.wedLcdData,
        this.thuLcdData,
        this.friLcdData,
        this.satLcdData,
        this.sunLcdData,
      ],
      this.dataSource,
      [
        this.activeData,
        this.monData,
        this.tueData,
        this.wedData,
        this.thuData,
        this.friData,
        this.satData,
        this.sunData,
        this.origSortData,
        this.swapSortData,
        this.destSortData,
        this.swapServiceData,
        this.serviceData,
      ],
    );
  }
}
