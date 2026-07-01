import { formatDate } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { BehaviorSubject, filter, map, switchMap, take } from 'rxjs';
import { SpecialCharacters } from 'src/app/core/enums';
import { CurrentLocation } from 'src/app/core/models/admin/location-admin.model';
import { UserAdmin } from 'src/app/core/models/admin/user-admin.model';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { FileUploadResults } from 'src/app/core/models/file-upload-results.model';
import { InterceptSummary } from 'src/app/core/models/position-operations/intercepts.model';
import { RevenueRecoveryRequest } from 'src/app/core/models/revenue-recovery/revenue-recovery';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { UnitConfigurationService } from 'src/app/core/services/common/unit-configuration/unit-configuration.service';
import { TableFilterUtilsService } from 'src/app/core/utils/table-filter/table-filter-utils.service';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  FileParseType,
  FileReturn,
  ParsedFileData,
} from '../../shared/file-upload/file-upload.constants';
import { Intercept } from '../../shared/intercept';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import {
  IMAGE_SRC,
  NO_RESULTS,
  VALIDATION_MESSAGE,
} from '../../shared/shared-constants';
import { AddNewScanComponent } from '../../shared/table/components/add-new-scan/add-new-scan.component';
import {
  PtnRangePackageValidator,
  weightValidator,
} from '../../shared/validators';
import {
  ColumnIds,
  ColumnText,
  CONST,
  SORT_OPTION_LIST,
  SORT_OPTIONS,
  WeightAudit,
} from './weight-audit.constants';

@Component({
  selector: 'app-weight-audit',
  templateUrl: './weight-audit.component.html',
  styleUrls: ['./weight-audit.component.scss'],
  standalone: false,
})
export class WeightAuditComponent
  extends Intercept
  implements OnInit, OnDestroy
{
  @ViewChild('addNewScan') addNewScanComponent!: AddNewScanComponent;
  readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);
  private readonly locationService = inject(LocationService);
  private readonly tableFilterUtils = inject(TableFilterUtilsService);
  private readonly _unitConfigurationService = inject(UnitConfigurationService);

  readonly tableData = signal<WeightAudit[]>([]);

  readonly displayedColumns = Object.values(ColumnIds);
  readonly SRC = IMAGE_SRC;
  readonly COLUMNTEXT = ColumnText;
  readonly NO_RESULTS = NO_RESULTS;
  readonly sortOption = SORT_OPTIONS;
  readonly SORT_OPTION_LIST = SORT_OPTION_LIST;
  readonly CONST = { ...CONST, ...VALIDATION_MESSAGE };
  readonly SpecialCharacters = SpecialCharacters;
  readonly PARSE_TYPE = FileParseType;

  readonly currentLocation = signal<CurrentLocation | undefined>(undefined);
  readonly currentUser = signal<UserAdmin | undefined>(undefined);

  // Create column search objects
  createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  // Create admin table columns
  trackingNumberData = this.createTableColumn(ColumnIds.TRACKING_NUMBER);
  sortDate = this.createTableColumn(ColumnIds.SORT_DATE);
  sortCode = this.createTableColumn(ColumnIds.SORT_CODE);

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);
  dataSource = new MatTableDataSource<WeightAudit>();
  form!: FormGroup;
  isFormSubmitted = signal(false);
  dropdownOpen = [false];
  minSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  maxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  sortCodeOption: Items[] = [];

  unitConfig = this._unitConfigurationService.getUnitMappingByType(
    this._unitConfigurationService.unitOfMeasureSystem(),
  );
  isFileUpload = false;
  fileUploadResults = signal<FileUploadResults | null>(null);

  tableMinSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  tableMaxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  enabledDates: Date[] = [];

  /**
   * OnInit Lifecycle hook
   *
   * @memberof WeightAuditTableComponent
   */
  ngOnInit(): void {
    this.form = new FormGroup({
      sortDate: new FormControl(new Date(), {
        nonNullable: true,
        validators: Validators.required,
      }),
      sortCode: new FormControl<string | null>(null, {
        validators: Validators.required,
      }),
      trackingNumbers: new FormControl('', {
        nonNullable: true,
        validators: Validators.compose([
          Validators.required,
          PtnRangePackageValidator.trackingNumberValidator(),
        ]),
      }),
      weight: new FormControl<number | null>(null, { nonNullable: true }),
      lb: new FormControl<number | null>(null, { nonNullable: true }),
      pallet: new FormControl(false, { nonNullable: true }),
    });
    this.dataSource.filterPredicate =
      this.tableFilterUtils.createCustomFilter('sortDate');
    this.formValueChanges();
    this.getCurrentUser();
    this.setSortCodeOption();
    this.getCurrentLocation();
  }

  ngOnDestroy(): void {
    this.resetState();
  }

  formValueChanges() {
    this.form
      .get('pallet')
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

  /**
   * get current user
   *
   * @memberof HandlingScanTableComponent
   */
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

  /**
   * Triggers when a dropdown option is checked/unchecked
   *
   * @param {*} $event
   * @param {AdminTableColumn} field
   * @memberof InboundScanTableComponent
   */
  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.SORT_CODE) {
      this.sortCode.formControl.setValue($event);
    }
    this.search();
  }

  /**
   * Filtering through the search bar
   *
   * @memberof InboundScanTableComponent
   */
  search() {
    this.commonUtils.searchFilter(
      [this.trackingNumberData, this.sortDate],
      this.dataSource,
      [this.sortCode],
    );
  }

  /**
   * Clear all the filters if user has searched/filtered any column
   *
   * @memberof InboundScanTableComponent
   */
  clearAllFilters() {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.tableData(),
      [this.trackingNumberData.formControl, this.sortDate.formControl],
      [this.sortCode],
    );
    this.resetSelectDropdowns.next(true);
  }

  /**
   * Figure out if filter button is enabled
   * Should not be enabled if user has not filtered any column
   *
   * @readonly
   * @memberof InboundScanTableComponent
   */
  get isFilterEnabled() {
    return (
      this.trackingNumberData.formControl.value !== '' ||
      this.sortDate.formControl.value !== '' ||
      this.sortCode.ids.length > 0
    );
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
      this.commonUtils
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

  private manualUpload(fileData: FileReturn, maxWeightExceedBypass = false) {
    this.commonUtils.updateLoadingModal(true);

    this.setWeightValidation();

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

      const revenueRecoveryRequest = {
        sortDate: formatDate(
          this.form.get('sortDate')?.value,
          'yyyy-MM-dd',
          'en-US',
        ),
        sortCode: this.form.get('sortCode')?.value,
        trackingNumber: trackingNumber[0],
        intercept: !!(intercepts.length > 0 && !isLocalIntercept),
        localIntercept: isLocalIntercept,
        sizeAudit: null,
        weightAudit: {
          iweight: Number(this.form.value.weight),
          fweight: Number(this.form.value.lb),
          pallet: !!this.form.value.pallet,
          weightAudit: maxWeightExceedBypass,
        },
        wWEF: null,
      };

      if (intercepts.length > 0 && !maxWeightExceedBypass) {
        this.commonUtils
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
    this.commonUtils.updateLoadingModal(true);

    const apis$ = fileData.returnData.map((val) => {
      const revenueRecoveryRequest = {
        additionalHandling: [],
        sortDate: formatDate(this.form.value.sortDate, 'yyyy-MM-dd', 'en-US'),
        sortCode: this.form.value.sortCode,
        sizeAudit: null,
        intercept: false,
        localIntercept: false,
        weightAudit: this.transformData(val),
        wWEF: null,
      };

      return {
        numbers: this.transformData(val).map(
          (val) => val.trackingNumber,
        ) as string[],
        call$: this._revenueRecoveryService.revenueRecoveryFileUpload(
          revenueRecoveryRequest,
          2,
        ),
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
    this._revenueRecoveryService
      .getRevenueRecovery(request, 2)
      .pipe(
        take(1),
        map((response) => {
          if (response?.status === 'WARNING') {
            this.warningPopup(fileData, response.message);
            return;
          }

          if (response.code === 200) {
            this.commonUtils.updateLoadingModal(false);
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);

            const index = this.tableData().findIndex(
              (i) => i.trackingNumber === trackingNumber[0],
            );

            const formData = {
              sortDate: this.form.get('sortDate')?.value,
              sortCode: this.form.get('sortCode')?.value,
              weight: this.form.get('weight')?.value,
              uowType: this.form.get('uowType')?.value,
              trackingNumber: trackingNumber[0],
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
    // Ensure at least 4 elements by adding empty strings for missing values
    return data.map((val) => ({
      trackingNumber: val.trackingNumber,
      weight: val.weight ?? '',
      unit: val.unit ?? '',
      uow: val.uow ?? '',
    }));
  }

  private setWeightValidation() {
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

      const revRecoveryCfgs = this.form.get('pallet')?.value
        ? configForPallet
        : configForPackage;
      const minWeight = revRecoveryCfgs?.minWeight as number;
      const maxWeight = revRecoveryCfgs?.maxWeight as number;
      this.form.setValidators(weightValidator(minWeight, maxWeight));
      this.form.updateValueAndValidity();
    }
  }

  /**
   * open dimension Exceed modal
   *
   * @memberof WorldWideExpressFreightTableComponent
   */
  warningPopup(weightAudit: FileReturn, message: string) {
    const body = message;
    this.commonUtils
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
          this.submit(weightAudit, true);
        }
      });
  }
}
