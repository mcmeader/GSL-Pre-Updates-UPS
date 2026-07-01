import type { AfterViewInit, OnInit } from '@angular/core';
import { Component, DestroyRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import type { ModalFormValue } from '@common-models/data.model';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import type { InputChangeEventDetail } from '@ionic/angular/standalone';
import {
  IonButton,
  IonCol,
  IonItem,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonRow,
} from '@ionic/angular/standalone';
import type {
  ActiveCarryOverLoads,
  ActiveCarryOverLoadsResponse,
} from '@models/position-operations/carry-over-loads.model';
import type { GleLoadsResponse } from '@models/position-operations/outbound-scan-gle.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { ActiveCarryOverLoadsService } from '@services/position-operations/active-carry-over-loads/active-carry-over-loads.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { FormTimePickerComponent } from '@shared/form/form-time-picker/form-time-picker.component';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CarryOverLoadsUtils } from '@utils/carry-over-loads/carry-over-loads.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import { BehaviorSubject, filter, map, of, switchMap } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { SmartBagCheckComponentComponent } from 'src/app/components/position-operations/active-carry-over-loads/smart-bag-check-component/smart-bag-check-component.component';
import { UldCountModalComponent } from 'src/app/components/position-operations/active-carry-over-loads/uld-count-modal/uld-count-modal.component';
import { AddEditUldModalComponent } from 'src/app/components/position-operations/outbound-scan-gle/add-edit-uld-modal/add-edit-uld-modal.component';
import { OutboundScanGleModalComponent } from 'src/app/components/position-operations/outbound-scan-gle/outbound-scan-gle-modal/outbound-scan-gle-modal.component';
import {
  CONST,
  ColumnIds,
  ColumnText,
  SORT_LIST,
  SORT_OPTIONS,
  ULD_TYPE_OPTIONS,
} from './active-carry-over-loads.constant';

@Component({
  selector: 'app-active-carry-over-loads',
  templateUrl: './active-carry-over-loads.component.html',
  styleUrl: './active-carry-over-loads.component.scss',
  imports: [
    FormDatePickerComponent,
    FormsModule,
    FormTextFieldComponent,
    FormTimePickerComponent,
    IonButton,
    IonCol,
    IonItem,
    IonLabel,
    IonRadio,
    IonRadioGroup,
    IonRow,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatNoDataRow,
    MatRow,
    MatRowDef,
    MatSort,
    MatTable,
    NoResultsFoundComponent,
    ReactiveFormsModule,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class ActiveCarryOverLoadsComponent implements OnInit, AfterViewInit {
  private readonly _dialog = inject(MatDialog);
  private readonly activeCarryOverLoadsService = inject(
    ActiveCarryOverLoadsService,
  );
  private readonly carryOverLoadUtils = inject(CarryOverLoadsUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  commonUtils = inject(CommonUtils);
  tableFilterUtilsService = inject(TableFilterUtilsService);
  private locationService = inject(LocationService);
  private userService = inject(UserService);

  readonly sort = viewChild.required(MatSort);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SORT_LIST = SORT_LIST;
  readonly SORT_OPTIONS = SORT_OPTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly ULD_TYPE_OPTIONS = ULD_TYPE_OPTIONS;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  carryLoadsForm!: FormGroup;
  selectedLoad!: ActiveCarryOverLoads;
  updateGleRequest!: GleLoadsResponse;
  closeDate = new Date();
  dataSource = new MatTableDataSource<ActiveCarryOverLoads>();
  dropdownOpen = [false, false];
  isLoadCreateDateSort = false;
  locationAutoLink: boolean = false;
  maxDate: Date = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  minDate: Date = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  originalData: ActiveCarryOverLoads[] = [];
  selectedUldNumberIndex: number | null = null;
  showEquipmentDetails: boolean = false;
  sortCodeOption: Items[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  defaultCloseTime = this.getFormTime();
  loadChartData = this.createAdminTableColumn(ColumnIds.LOAD_CHART);
  loadCreateData = this.createAdminTableColumn(ColumnIds.LOAD_CREATE_DATE);
  loadKeyData = this.createAdminTableColumn(ColumnIds.LOAD_KEY);
  movementData = this.createAdminTableColumn(ColumnIds.MOVEMENT);
  originSortData = this.createAdminTableColumn(ColumnIds.ORIGIN_SORT);
  pkgCountData = this.createAdminTableColumn(ColumnIds.ULD_PKG_COUNT);
  sealNumberData = this.createAdminTableColumn(ColumnIds.SEAL_NUMBER);
  uldCountData = this.createAdminTableColumn(ColumnIds.ULD_COUNT);
  uldNumberData = this.createAdminTableColumn(ColumnIds.ULD_NUMBER);
  uldTypeData = this.createAdminTableColumn(ColumnIds.ULD_TYPE);

  ngOnInit(): void {
    this.initForm();
    this.dataSource.filterPredicate =
      this.tableFilterUtilsService.createCustomFilter(
        'loadCreateDate' as keyof ActiveCarryOverLoads,
        '',
        ['origSort' as keyof ActiveCarryOverLoads],
      );

    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.resetState();
          this.getActiveLoads();
        }),
      )
      .subscribe();

    this.locationService
      .getCurrentLocation$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((value) => !!value),
        map((locationConfig) => {
          this.locationAutoLink =
            locationConfig?.location?.locationDetails?.autoLink ?? false;
        }),
      )
      .subscribe();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort();
    this.sort().disableClear = true;
  }

  timeChanged(event: string) {
    this.carryLoadsForm.get('closeTime')?.setValue(event);
    this.carryLoadsForm.updateValueAndValidity();
  }

  createAdminTableColumn(columnId: string) {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  resetState() {
    this.selectedUldNumberIndex = null;
    if (this.carryLoadsForm) {
      this.carryLoadsForm.reset({
        closeDate: new Date(),
      });
    }
    if (
      this.uldNumberData?.formControl.value ||
      this.sealNumberData?.formControl.value
    ) {
      this.uldNumberData.formControl.setValue('');
      this.sealNumberData.formControl.setValue('');
    }
  }

  getActiveLoads() {
    this.activeCarryOverLoadsService
      .getActiveLoads()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((result) => {
          this.activeLoadsDataSet(result);
        }),
      )
      .subscribe();
  }

  activeLoadsDataSet(result: ActiveCarryOverLoadsResponse) {
    if (result.response.carryOverLoads.length == 0) {
      this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
    }
    this.dataSource.data = this.mapToDatasource(result.response.carryOverLoads);
    this.originalData = this.mapToDatasource(result.response.carryOverLoads);
    this.setSortCodeOption();
  }

  mapToDatasource(data: any[]): ActiveCarryOverLoads[] {
    const tableData: ActiveCarryOverLoads[] = [];
    data?.forEach((dat) => {
      const origin = dat?.loadKeyresponse?.origin;
      const isQualifierIncluded = dat?.sort?.length == 2;
      const origSort =
        dat?.loadKeyresponse?.discriminator == 'INTERNATIONAL'
          ? isQualifierIncluded
            ? `${dat.origSort}`
            : `${dat.origSort}${origin.qualifier || ''}`
          : dat.origSort;

      const record = {
        ...dat,
        origSort,
      };

      tableData.push(record);
    });
    return tableData;
  }

  setSortCodeOption() {
    this.sortCodeOption = [];
    this.dataSource.data.forEach((item) => {
      const isReasonTypeAdded = this.sortCodeOption.find(
        (i) => i.id === item.origSort,
      );
      if (!isReasonTypeAdded) {
        this.sortCodeOption.push({
          id: item.origSort,
          selected: true,
        });
      }
    });
  }

  initForm() {
    this.carryLoadsForm = this.fb.group({
      closeDate: [new Date(), Validators.required],
      closeTime: [this.defaultCloseTime, Validators.required],
      percentFull: [
        '',
        [Validators.required, Validators.min(0), Validators.max(100)],
      ],
    });
  }

  getFormTime() {
    const currentDate = new Date();
    const hours = currentDate.getHours().toString();
    const minutes = currentDate.getMinutes().toString();
    const tranformHours = hours.length > 1 ? hours : '0' + hours;
    const tranformMinutes = minutes.length > 1 ? minutes : '0' + minutes;

    return `${tranformHours}:${tranformMinutes}`;
  }

  onStatusChangeForDropdowns(
    $event: string | string[] | CustomEvent<InputChangeEventDetail>,
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case ColumnIds.ULD_TYPE:
        this.uldTypeData.formControl.setValue($event as string);
        break;
      case ColumnIds.ORIGIN_SORT:
        this.originSortData.formControl.setValue($event as string);
        break;
      default:
        break;
    }
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [
        this.uldNumberData,
        this.sealNumberData,
        this.loadKeyData,
        this.loadChartData,
        this.movementData,
        this.pkgCountData,
        this.loadCreateData,
      ],
      this.dataSource,
      [this.uldTypeData, this.originSortData],
    );
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.originalData,
      [
        this.uldNumberData.formControl,
        this.sealNumberData.formControl,
        this.loadKeyData.formControl,
        this.loadChartData.formControl,
        this.movementData.formControl,
        this.pkgCountData.formControl,
        this.loadCreateData.formControl,
      ],
      [this.uldTypeData, this.originSortData],
    );
    this.resetSelectDropdowns.next(true);
  }

  openUldCountPopup(activeCarryOverLoads: ActiveCarryOverLoads, index: number) {
    if (this.selectedUldNumberIndex !== index) {
      this.selectedUldNumberIndex = null;
    }
    const dialogRef = this._dialog.open(UldCountModalComponent, {
      width: '88.75rem',
      disableClose: true,
      data: {
        ...activeCarryOverLoads,
        selectedUldNumberIndex: this.selectedUldNumberIndex,
        smartBag:
          activeCarryOverLoads.loadKeyresponse?.discriminator === 'DOMESTIC' &&
          this.locationAutoLink,
      },
    });
    dialogRef?.afterClosed().subscribe((resp) => {
      if (resp) {
        this.selectedUldNumberIndex = null;
        this.getActiveLoads();
      }
    });
  }

  submit() {
    if (
      this.carryLoadsForm.get('bay')?.value &&
      this.carryLoadsForm.get('belt')?.value &&
      !this.carryLoadsForm.get('equipmentNumber')?.value &&
      !this.carryLoadsForm.get('equipmentType')?.value
    ) {
      this.getGleLoad();
    } else if (
      this.carryLoadsForm.get('equipmentNumber')?.value &&
      this.carryLoadsForm.get('equipmentType')?.value
    ) {
      this.updateGleLoad();
    } else {
      this.closeTheLoad();
    }
  }

  updateGleLoad() {
    this.carryOverLoadUtils
      .updateGleLoad(this.updateGleRequest.response, this.selectedLoad)
      .subscribe((data) => {
        if (data.code === 200)
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
      });
  }

  getGleLoad() {
    this.carryOverLoadUtils
      .getGleLoad(this.carryLoadsForm.getRawValue(), this.selectedLoad)
      .subscribe((data) => {
        if (data.code === 200) {
          this.showEquipmentDetails = true;
          this.carryLoadsForm
            .get('sealNumber')
            ?.setValue(data.response.sealNumber);
          this.carryLoadsForm
            .get('equipmentNumber')
            ?.setValue(data.response.equipmentNumber);
          this.carryLoadsForm
            .get('equipmentType')
            ?.setValue(data.response.equipmentType);
          this.updateGleRequest = data;
        }
      });
  }

  closeTheLoad(smartBagCheck: boolean = true) {
    // Determine SmartBag check based on load type and auto-linking
    const isDomestic =
      this.selectedLoad?.loadKeyresponse?.discriminator === 'DOMESTIC';
    smartBagCheck = isDomestic && this.locationAutoLink;

    const tableData = this.dataSource.data;
    const closeDate = this.carryLoadsForm.get('closeDate')?.value;
    const closeTime = this.carryLoadsForm.get('closeTime')?.value;
    const uldIndex = this.selectedUldNumberIndex ?? 0;
    const loadId = this.selectedLoad?.id;

    const performClose = (checkSmartBag: boolean) =>
      this.carryOverLoadUtils.closeTheLoad(
        tableData,
        closeDate,
        closeTime,
        this.carryLoadsForm,
        uldIndex,
        checkSmartBag,
        loadId,
      );

    performClose(smartBagCheck)
      .pipe(
        switchMap((resp) => {
          if (resp.code !== 200) return of(null);

          // Scenario 1: SmartBagCheck is false originally which means it is either an international load or location has autoLink disabled
          if (!smartBagCheck) {
            this.finalizeClose();
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
            return this.activeCarryOverLoadsService.getActiveLoads();
          }

          // Scenario 2: SmartBagCheck is true and bag data is present which means it is a domestic load and location has autoLink enabled
          if (resp.response?.[0]?.bag) {
            const clonedForm = this.fb.group({
              closeDate: [
                this.carryLoadsForm.get('closeDate')?.value,
                Validators.required,
              ],
              closeTime: [
                this.carryLoadsForm.get('closeTime')?.value,
                Validators.required,
              ],
              percentFull: [
                this.carryLoadsForm.get('percentFull')?.value,
                [Validators.required, Validators.min(0), Validators.max(100)],
              ],
            });

            this.dialog
              .open(SmartBagCheckComponentComponent, {
                data: {
                  selectedLoad: this.selectedLoad,
                  response: resp.response,
                  carryLoadsForm: clonedForm,
                },
              })
              .afterClosed()
              .subscribe((data: boolean) => {
                if (data) {
                  this.activeCarryOverLoadsService
                    .getActiveLoads()
                    .subscribe((loads) => {
                      this.activeLoadsDataSet(loads);
                    });
                }
              });

            this.finalizeClose();
            return of(null);
          }

          // Scenario 3: SmartBagCheck is true but no bag data, retry with check disabled
          return of(null).pipe(
            switchMap(() => performClose(false)),
            switchMap((retryResp) => {
              if (retryResp.code === 200) {
                this.finalizeClose();
                this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
                return this.activeCarryOverLoadsService.getActiveLoads();
              }
              return of(null);
            }),
          );
        }),
      )
      .subscribe((resp) => {
        if (resp) {
          this.activeLoadsDataSet(resp);
        }
      });
  }

  openOutboundPopup(activeCarryOverLoad: ActiveCarryOverLoads) {
    const dialogRef = this._dialog.open(OutboundScanGleModalComponent, {
      width: '35.75rem',
      disableClose: true,
      panelClass: 'dialog-offset-viewport',
      data: {
        carryOverLoad: true,
        activeCarryOverLoad,
        sealNumber: activeCarryOverLoad?.sealNumber,
        movement: activeCarryOverLoad?.movement,
      },
    });
    dialogRef?.afterClosed().subscribe(() => {
      this.getActiveLoads();
    });
  }

  onRadioChange(value: ActiveCarryOverLoads): void {
    const closeDate = this.carryLoadsForm.get('closeDate')?.value;

    this.carryLoadsForm.get('sortCode')?.setValue(value.origSort);
    this.carryLoadsForm.get('sortDate')?.setValue(closeDate);
    this.selectedLoad = value;
  }

  loadKeyUpdate() {
    const origSort =
      this.selectedLoad.origSort.length == 2
        ? this.selectedLoad.origSort?.[0]
        : this.selectedLoad.origSort;
    this.dialog
      .open(AddEditUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: {
          formData: {
            sortDate: this.carryLoadsForm.value.closeDate,
            sort: origSort,
            equipmentNumber: this.selectedLoad.uldNumber,
            equipmentType: this.selectedLoad.uldType,
            loadKey: this.selectedLoad.loadKey,
          },
          currentStep: 1,
          isLoadKeyUpdate: true,
          selectedLoad: this.selectedLoad,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.updateUld) {
          this.getActiveLoads();
          this.selectedUldNumberIndex = null;
        }
      });
  }

  addNewUldRow(uldData: ModalFormValue) {
    const newRow = {
      ...uldData,
      sealNumber: uldData?.sealControl,
      createSortDate: uldData?.sortDate,
      loadName: uldData?.load,
      loadChart: '',
      parentUld: '',
      type: uldData.equipmentType,
    };
    const tableData = this.dataSource.data;
    tableData.unshift(newRow);
    this.dataSource.data = [...tableData];
  }

  get isFilterEnabled() {
    return (
      this.uldNumberData.formControl.value !== '' ||
      this.sealNumberData.formControl.value !== '' ||
      this.loadKeyData.formControl.value !== '' ||
      this.loadChartData.formControl.value !== '' ||
      this.movementData.formControl.value !== '' ||
      this.pkgCountData.formControl.value !== '' ||
      this.loadCreateData.formControl.value !== '' ||
      this.uldTypeData.ids.length > 0 ||
      this.originSortData.ids.length > 0
    );
  }

  private finalizeClose() {
    this.selectedUldNumberIndex = null;
    this.carryLoadsForm.reset({ closeDate: new Date() });
  }
}
