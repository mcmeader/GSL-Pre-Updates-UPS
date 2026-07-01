import { formatDate } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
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
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { CurrentLocation } from '@models/admin/location-admin.model';
import { UserAdmin } from '@models/admin/user-admin.model';
import { Items } from '@models/common/items.model';
import { TableColumn } from '@models/common/table-column.model';
import { FileUploadResults } from '@models/file-upload-results.model';
import { InterceptSummary } from '@models/position-operations/intercepts.model';
import { RevenueRecoveryRequest } from '@models/revenue-recovery/revenue-recovery';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { UnitConfigurationService } from '@services/common/unit-configuration/unit-configuration.service';
import { FileUploadResultsComponent } from '@shared/file-upload-results/file-upload-results.component';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { Intercept } from '@shared/intercept';
import {
  FileParseType,
  FileReturn,
  ParsedFileData,
} from '@shared/modal/file-upload/file-upload.constants';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS, VALIDATION_MESSAGE } from '@shared/shared-constants';
import { AddNewScanComponent } from '@shared/table/components/add-new-scan/add-new-scan.component';
import { FileUploadButtonComponent } from '@shared/table/components/add-new-scan/file-upload-button/file-upload-button.component';
import { TableHeaderDropdownComponent } from '@shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { FilterIconComponent } from '@shared/table/components/table-header/filter-icon/filter-icon.component';
import { TableSearchComponent } from '@shared/table/components/table-search-component/table-search.component';
import { TableTrackingNumberCellComponent } from '@shared/table/components/table-tracking-number-cell/table-tracking-number-cell.component';
import {
  dimensionValidator,
  PtnRangePackageValidator,
} from '@shared/validators';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import { BehaviorSubject, filter, map, switchMap, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  ColumnIds,
  ColumnText,
  CONST,
  SizeAudit,
  SORT_OPTION_LIST,
  SORT_OPTIONS,
} from './size-audit.constants';

@Component({
  selector: 'app-size-audit',
  templateUrl: './size-audit.component.html',
  styleUrls: ['./size-audit.component.scss'],
  imports: [
    AddNewScanComponent,
    FileUploadButtonComponent,
    FileUploadResultsComponent,
    FilterIconComponent,
    FormCheckboxComponent,
    FormDatePickerComponent,
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCol,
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
    MatTable,
    NoResultsFoundComponent,
    ReactiveFormsModule,
    TableHeaderDropdownComponent,
    TableSearchComponent,
    TableTrackingNumberCellComponent,
  ],
})
export class SizeAuditComponent extends Intercept implements OnInit {
  private readonly _tableFilterUtilsService = inject(TableFilterUtilsService);
  private readonly _unitConfigurationService = inject(UnitConfigurationService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly locationService = inject(LocationService);
  private readonly userService = inject(UserService);

  readonly addNewScanComponent =
    viewChild.required<AddNewScanComponent>('addNewScan');

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST, ...VALIDATION_MESSAGE };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SORT_OPTION_LIST = SORT_OPTION_LIST;
  readonly sortOption = SORT_OPTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly FILE_TYPE = FileParseType;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly currentLocation = signal<CurrentLocation | undefined>(undefined);
  readonly currentUser = signal<UserAdmin | undefined>(undefined);
  readonly tableData = signal<SizeAudit[]>([]);
  fileUploadResults = signal<FileUploadResults | null>(null);
  isFormSubmitted = signal(false);

  form!: FormGroup;
  dataSource = new MatTableDataSource<SizeAudit>();
  dropdownOpen = [false];
  enabledDates: Date[] = [];
  isFileUpload = false;
  maxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  minSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  sortCodeOption: Items[] = [];
  tableMaxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  tableMinSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  readonly displayedColumns = Object.values(ColumnIds);
  height = this.createTableColumn(ColumnIds.HEIGHT);
  length = this.createTableColumn(ColumnIds.LENGTH);
  sortCode = this.createTableColumn(ColumnIds.SORT_CODE);
  sortDate = this.createTableColumn(ColumnIds.SORT_DATE);
  trackingNumber = this.createTableColumn(ColumnIds.TRACKING_NUMBER);
  udwType = this.createTableColumn(ColumnIds.UDW_TYPE);
  unitConfig = this._unitConfigurationService.getUnitMappingByType(
    this._unitConfigurationService.unitOfMeasureSystem(),
  );
  width = this.createTableColumn(ColumnIds.WIDTH);

  createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  constructor() {
    super();
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: [null, Validators.required],
      trackingNumbers: [
        '',
        [
          Validators.required,
          PtnRangePackageValidator.trackingNumberValidator(),
        ],
      ],
      lengthInput: ['1.0', Validators.required],
      widthInput: ['1.0', Validators.required],
      heightInput: ['1.0', Validators.required],
      palletCheckBox: [false],
    });

    this.dataSource.filterPredicate =
      this._tableFilterUtilsService.createCustomFilter('sortDate');
    this.formValueChanges();
    this.getCurrentUser();
    this.setSortCodeOption();
    this.getCurrentLocation();
  }

  formValueChanges() {
    this.form
      .get('palletCheckBox')
      ?.valueChanges.pipe(
        filter((v) => v !== null),
        takeUntilDestroyed(this.destroy),
      )
      .subscribe(() => {
        const isFormSubmitted = this.isFormSubmitted();
        if (isFormSubmitted) {
          this.isFormSubmitted.set(false);
          this.form.setValidators(null);
          this.form.updateValueAndValidity();
        }
      });
  }

  getCurrentUser() {
    this.userService
      .getCurrentUser$()
      .pipe(
        filter((user) => !!user && !!Object.keys(user).length),
        takeUntilDestroyed(this.destroy),
        switchMap((_user) => {
          this.currentUser.set(_user);
          return this.getIntercepts();
        }),
      )
      .subscribe();
  }

  getCurrentLocation() {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currentLocation.set(val);
        if (val.location?.locationDetails.country.unit) {
          this._unitConfigurationService.unitOfMeasureSystem.set(
            val.location?.locationDetails.country.unit,
          );
        }
        this.unitConfig = this._unitConfigurationService.getUnitMappingByType(
          this._unitConfigurationService.unitOfMeasureSystem(),
        );
        this.resetState();
      });
  }

  resetState() {
    this.tableData.set([]);
    this.dataSource.data = [];
    this.form.setValidators(null);
    this.form.updateValueAndValidity();
    this.form.reset({
      sortDate: new Date(),
      lengthInput: '1.0',
      widthInput: '1.0',
      heightInput: '1.0',
    });
  }

  setSortCodeOption() {
    this.sortCodeOption = [];
    this.dataSource.data.forEach((item) => {
      const isSortCodeAdded = this.sortCodeOption.find(
        (i) => i.id === item.sortCode,
      );
      if (!isSortCodeAdded) {
        this.sortCodeOption.push({
          id: item.sortCode,
          selected: true,
        });
      }
    });
  }

  setDateRangeValidation() {
    const dates = this.dataSource.data.map((item) =>
      new Date(item.sortDate).getTime(),
    );
    // Find min date
    this.tableMinSortDate = new Date(Math.min(...dates));

    // Find max date
    this.tableMaxSortDate = new Date(Math.max(...dates));

    // enabled dates
    this.enabledDates = dates.map((d) => new Date(d));
  }

  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.SORT_CODE) {
      this.sortCode.formControl.setValue($event);
    }
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [
        this.trackingNumber,
        this.sortDate,
        this.length,
        this.width,
        this.height,
        this.udwType,
      ],
      this.dataSource,
      [this.sortCode],
    );
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.tableData(),
      [this.trackingNumber.formControl, this.sortDate.formControl],
      [this.sortCode],
    );
    this.resetSelectDropdowns.next(true);
  }

  get isFilterEnabled() {
    return (
      this.trackingNumber.formControl.value !== '' ||
      this.sortDate.formControl.value !== '' ||
      this.sortCode.ids.length > 0
    );
  }

  formatValue(value: string): string {
    const numValue = Number(value);
    return value.includes('.') ? value : numValue.toFixed(1);
  }

  setDimensionValidation() {
    if (
      this.currentLocation()?.location?.configurations.gslConfigurations
        .revenueRecoveryDetails
    ) {
      const configForPackage =
        this.currentLocation()?.location?.configurations.gslConfigurations
          .revenueRecoveryDetails.revRecoveryPackage;
      const configForPallet =
        this.currentLocation()?.location?.configurations.gslConfigurations
          .revenueRecoveryDetails.revRecoveryPallet;

      const revRecoveryCfgs = this.form.get('palletCheckBox')?.value
        ? configForPallet
        : configForPackage;
      const maxDimension = revRecoveryCfgs?.maxDimension as number;
      const minDimension = revRecoveryCfgs?.minDimension as number;

      this.form.setValidators(dimensionValidator(minDimension, maxDimension));
      this.form.updateValueAndValidity();
    }
  }

  warningPopup(sizeAudit: FileReturn, message: string) {
    const body = message;
    this.commonPopupUtils
      .openWarningModal({
        header: CONST.WARNING_MODAL.HEADER,
        body: body,
        confirmButtonText: CONST.WARNING_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CONST.WARNING_MODAL.REJECT_BUTTON,
        extraClass: 'large-confirm-btn',
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.button === BUTTON_CLICK.ACCEPT) {
          this.submit(sizeAudit, true);
        }
      });
  }

  submit(fileData: FileReturn, isFileUpload: boolean) {
    this.isFileUpload = isFileUpload;

    const trackingNumber = fileData.returnData
      .flatMap((val) => val)
      .map((val) => val.trackingNumber);

    const intercept = this.intercepts().filter((item) =>
      trackingNumber.includes(item.trackingNumber),
    );

    if (intercept.length > 0) {
      this.commonPopupUtils
        .openPackageInterceptPopup(
          intercept.map((val) => val.trackingNumber).toString(),
          !!intercept.find((val) => val.interceptType === 'LOC'),
        )
        .afterClosed()
        .subscribe((resp) => {
          if (resp === 'yes') {
            this.upload(fileData);
          } else {
            this.form.reset({
              sortDate: this.commonUtils.getDateFromString(
                this.form.get('sortDate')?.value,
              ),
              sortCode: this.form.get('sortCode')?.value,
            });
          }
        });
    } else {
      this.upload(fileData);
    }
  }

  private upload(fileData: FileReturn) {
    if (this.isFileUpload) {
      this.fileUpload(fileData);
    } else {
      this.manualUpload(fileData);
    }
  }

  private manualUpload(fileData: FileReturn, maxSizeExceedBypass = false) {
    this.setDimensionValidation();

    if (!this.form.invalid) {
      this.form.setValidators(null);
      this.form.updateValueAndValidity();

      this.isFormSubmitted.set(true);

      const trackingNumber = fileData.returnData
        .flatMap((val) => val)
        .map((val) => val.trackingNumber);

      const intercepts = this.intercepts().filter(
        (item) => item.trackingNumber === trackingNumber[0],
      );

      const isLocalIntercept = intercepts.some((val: InterceptSummary) => {
        return val.interceptType === 'LOC';
      });

      const { lengthInput, widthInput, heightInput } = this.form.value;

      let revenueRecoveryRequest = {
        sortDate: formatDate(
          this.form.get('sortDate')?.value,
          'yyyy-MM-dd',
          'en-US',
        ),
        sortCode: this.form.get('sortCode')?.value,
        trackingNumber: trackingNumber[0] ?? '',
        sizeAudit: {
          length: this.form.value.lengthInput,
          width: this.form.value.widthInput,
          height: this.form.value.heightInput,
          pallet: !!this.form.value.palletCheckBox,
          sizeAudit: maxSizeExceedBypass,
        },
        intercept: !!intercepts && !isLocalIntercept,
        localIntercept: isLocalIntercept,
        weightAudit: null,
        wWEF: null,
        length: this.formatValue(lengthInput),
        width: this.formatValue(widthInput),
        height: this.formatValue(heightInput),
      };

      if (intercepts.length > 0 && !maxSizeExceedBypass) {
        this.commonPopupUtils
          .openPackageInterceptPopup(
            intercepts.map((val) => val.trackingNumber).toString(),
            isLocalIntercept,
          )
          .afterClosed()
          .subscribe(() => {
            this.callManualFileUpload(
              revenueRecoveryRequest,
              fileData,
              trackingNumber,
            );
          });
      } else {
        this.callManualFileUpload(
          revenueRecoveryRequest,
          fileData,
          trackingNumber,
        );
      }
    }
  }

  private fileUpload(fileData: FileReturn) {
    const apis$ = fileData.returnData.map((val) => {
      const request = {
        additionalHandling: [],
        sortDate: formatDate(this.form.value.sortDate, 'yyyy-MM-dd', 'en-US'),
        sortCode: this.form.value.sortCode,
        sizeAudit: this.transformData(val),
        intercept: false,
        localIntercept: false,
        weightAudit: null,
        wWEF: null,
      };
      return {
        numbers: this.transformData(val).map(
          (val) => val.trackingNumber,
        ) as string[],
        call$: this._revenueRecoveryService
          .revenueRecoveryFileUpload(request, 1)
          .pipe(take(1)),
      };
    });

    this.commonUtils
      .runFileUploadCallsInChunks(
        apis$,
        this.commonUtils.generateUploadString(
          new Date(),
          this.currentLocation()?.location?.locationDetails.code || '',
          this.currentUser()?.loginId || '',
        ),
        fileData.fileName,
        fileData.fileSize,
      )
      .subscribe((succeeded) => {
        if (succeeded) {
          this.form.reset({
            sortDate: this.commonUtils.getDateFromString(
              formatDate(this.form.value.sortDate, 'yyyy-MM-dd', 'en-US'),
            ),
            lengthInput: '1.0',
            widthInput: '1.0',
            heightInput: '1.0',
          });

          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        }
      });
  }

  private callManualFileUpload(
    request: RevenueRecoveryRequest,
    fileData: FileReturn,
    trackingNumber: string[],
  ) {
    const { lengthInput, widthInput, heightInput } = this.form.value;

    this._revenueRecoveryService
      .getRevenueRecovery(request, 1)
      .pipe(
        take(1),
        map((response) => {
          if (response?.status === 'WARNING') {
            this.warningPopup(fileData, response.message);
            return;
          }

          if (response.code === 200) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);

            const index = this.tableData().findIndex(
              (i) => i.trackingNumber === trackingNumber[0],
            );

            const formData = {
              sortDate: this.form.get('sortDate')?.value,
              sortCode: this.form.get('sortCode')?.value,
              length: lengthInput,
              width: widthInput,
              height: heightInput,
              udwType: this.form.get('udwType')?.value,
              trackingNumber: trackingNumber[0] ?? '',
            };

            if (index > -1) {
              this.tableData.update((current) => {
                current[index] = formData;
                return [...current];
              });
            } else {
              this.tableData.update((current) => {
                return [{ ...formData }, ...current];
              });
            }
            this.dataSource.data = this.tableData();
            this.setSortCodeOption();
            this.setDateRangeValidation();
            this.form.reset({
              sortDate: this.commonUtils.getDateFromString(request.sortDate),
              lengthInput: '1.0',
              widthInput: '1.0',
              heightInput: '1.0',
            });
          }
        }),
      )
      .subscribe();
  }

  private transformData(data: ParsedFileData[]): any[] {
    // Ensure at least 6 elements by adding empty strings for missing values
    return data.map((val) => ({
      trackingNumber: val.trackingNumber,
      length: val.length ?? '',
      width: val.width ?? '',
      height: val.height ?? '',
      unit: val.unit ?? '',
      uow: val.uow ?? '',
    }));
  }
}
