import { formatDate } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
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
import { Items } from '@models/common/items.model';
import { TableColumn } from '@models/common/table-column.model';
import {
  CountryLimits,
  RevenueRecoveryRequest,
  WWEFItem,
} from '@models/revenue-recovery/revenue-recovery';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { UnitConfigurationService } from '@services/common/unit-configuration/unit-configuration.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { IOption } from '@shared/form/form-select/form-select.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { Intercept } from '@shared/intercept';
import { FileParseType } from '@shared/modal/file-upload/file-upload.constants';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS, VALIDATION_MESSAGE } from '@shared/shared-constants';
import { AddNewScanComponent } from '@shared/table/components/add-new-scan/add-new-scan.component';
import { TableHeaderDropdownComponent } from '@shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { FilterIconComponent } from '@shared/table/components/table-header/filter-icon/filter-icon.component';
import { TableSearchComponent } from '@shared/table/components/table-search-component/table-search.component';
import { TableTrackingNumberCellComponent } from '@shared/table/components/table-tracking-number-cell/table-tracking-number-cell.component';
import {
  PtnRangePackageValidator,
  maxValidator,
  nonZeroValidator,
} from '@shared/validators';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { BehaviorSubject, filter, map, switchMap, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { PackageInterceptConfirmationModalComponent } from '../package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import {
  CONST,
  COUNTRY_LIST,
  ColumnIds,
  ColumnText,
} from './world-wide-express-freight.constant';
import { WWEF } from './world-wide-express.model';

@Component({
  selector: 'app-world-wide-express-freight',
  templateUrl: './world-wide-express-freight.component.html',
  styleUrls: ['./world-wide-express-freight.component.scss'],
  imports: [
    AddNewScanComponent,
    FilterIconComponent,
    FormDatePickerComponent,
    FormSelectComponent,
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
export class WorldWideExpressFreightComponent
  extends Intercept
  implements OnInit
{
  private readonly _unitConfigurationService = inject(UnitConfigurationService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  private readonly locationService = inject(LocationService);
  private readonly userService = inject(UserService);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST, ...VALIDATION_MESSAGE };
  readonly COUNTRY_LIST = COUNTRY_LIST;
  readonly NO_RESULTS = NO_RESULTS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly PARSE_TYPE = FileParseType;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly countryLimits = signal<CountryLimits[]>([]);
  readonly countryList = signal<IOption[]>([]);
  readonly currentLocation = signal<CurrentLocation | undefined>(undefined);
  readonly originCountry = signal<CountryLimits | undefined>(undefined);
  readonly selectedCountry = signal<CountryLimits | undefined>(undefined);
  readonly tableData = signal<WWEF[]>([]);
  isFormSubmitted = signal(false);

  form!: FormGroup;
  dataSource = new MatTableDataSource<WWEF>();
  dropdownOpen = [false];
  enabledDates: Date[] = [];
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
  sortCode = this.createTableColumn(ColumnIds.SORT_CODE);
  sortDate = this.createTableColumn(ColumnIds.SORT_DATE);
  trackingNumber = this.createTableColumn(ColumnIds.TRACKING_NUMBER);
  unitConfig = this._unitConfigurationService.getUnitMappingByType(
    this._unitConfigurationService.unitOfMeasureSystem(),
  );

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
    this.initForm();
    this.formValueChanges();
    this.getCurrentUser();
    this.getCurrentLocation();
    this.setSortCodeOption();
    this.dataSource.filterPredicate = this.createFilter();
    this.getCountryLimits();
  }

  getCurrentUser(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        filter((user) => !!user && !!Object.keys(user).length),
        takeUntilDestroyed(this.destroy),
        switchMap(() => {
          return this.getIntercepts();
        }),
      )
      .subscribe();
  }

  getCurrentLocation(): void {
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

  resetState(): void {
    this.tableData.set([]);
    this.dataSource.data = [];
    this.form.reset({
      sortDate: new Date(),
      length: '1.0',
      width: '1.0',
      height: '1.0',
    });
  }

  formValueChanges(): void {
    this.form
      .get('destination')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((selectedCode) => {
        const selectedCountry = this.countryLimits().find(
          (country) => country.countryCode === selectedCode,
        );
        this.selectedCountry.set(selectedCountry);
        this.updateValidations(['weight'], [Validators.required]);
      });

    this.form.get('trackingNumbers')?.valueChanges.subscribe(() => {
      this.isFormSubmitted.set(false);
    });
    this.form.get('lb')?.valueChanges.subscribe((value) => {
      const lbValue = Number(value);
      const weight = Number(this.form.get('weight')?.value);
      if (!weight && lbValue) {
        const validations = [Validators.required];
        this.updateValidations(['weight'], validations);
        this.isFormSubmitted.set(false);
      }
    });
  }

  getCountryLimits(): void {
    this._revenueRecoveryService
      .getCountryLimits()
      .pipe(
        take(1),
        map((response) => {
          this.countryLimits.set(response?.response?.countryLimits || []);
          const countryList = this.countryLimits().map((country) => ({
            label: `${country.countryName}-${country.countryCode}`,
            value: country.countryCode,
          }));

          this.countryList.set(countryList);
        }),
      )
      .subscribe();
  }

  setSortCodeOption(): void {
    this.sortCodeOption = [];
    this.dataSource.data.forEach((item) => {
      const isReasonTypeAdded = this.sortCodeOption.find(
        (i) => i.id === item.sortCode,
      );
      if (!isReasonTypeAdded) {
        this.sortCodeOption.push({
          id: item.sortCode,
          selected: true,
        });
      }
    });
  }

  setDateRangeValidation(): void {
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

  initForm(): void {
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
      destination: [null, Validators.required],
      length: ['1.0', Validators.required],
      width: ['1.0', Validators.required],
      height: ['1.0', Validators.required],
      weight: [null, Validators.required],
      lb: [null],
    });
  }

  filterByTextColumn(filters: WWEF, data: WWEF, filterKey: string): boolean {
    const value = filters[filterKey as keyof WWEF];
    const rowValue = data[filterKey as keyof WWEF];
    const searchData = rowValue?.toString().toLowerCase() || '';
    const searchValue = value?.toString().toLowerCase();
    if (searchValue) {
      return searchValue.includes(searchData);
    } else {
      return searchData ? searchData.includes(searchValue) : false;
    }
  }

  onStatusChangeForDropdowns(
    $event: string | string[],
    field: TableColumn,
  ): void {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.SORT_CODE) {
      this.sortCode.formControl.setValue($event);
    }
    this.search();
  }

  search(): void {
    this.commonUtils.searchFilter(
      [this.trackingNumber, this.sortDate],
      this.dataSource,
      [this.sortCode],
    );
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.tableData(),
      [this.trackingNumber.formControl, this.sortDate.formControl],
      [this.sortCode],
    );
    this.resetSelectDropdowns.next(true);
  }

  submit(): void {
    const { length, width, height, weight, lb } = this.form.value;
    const trackingNumbers = this.form.value.trackingNumbers.split(',');
    const validations = [Validators.required, nonZeroValidator()];
    const lbValue = Number(lb);
    const weightValue = Number(weight);
    const fields = ['length', 'width', 'height', 'weight'];

    // Remove 'weight' if the condition is met
    const updatedFields =
      !weightValue && lbValue ? fields.filter((f) => f !== 'weight') : fields;

    this.updateValidations(updatedFields, validations);

    if (
      this.currentLocation()?.location?.configurations?.gslConfigurations
        .revenueRecoveryDetails
    ) {
      const unitType = this._unitConfigurationService.unitOfMeasureSystem();
      const maxWeight =
        unitType == 'I'
          ? this.selectedCountry()?.maxWeight_I
          : this.selectedCountry()?.maxWeight_M;
      const defaultValidation =
        !weightValue && lbValue ? [Validators.required] : validations;
      const updatedValidation = [
        ...defaultValidation,
        maxValidator(maxWeight as number),
      ];
      this.updateValidations(['weight'], updatedValidation);
    }
    this.isFormSubmitted.set(true);

    if (this.form.invalid) {
      return;
    }

    const newRecords = trackingNumbers.map((trackingNumber: string) => {
      const item: WWEF = {
        sortDate: formatDate(
          this.form.value.sortDate,
          'MMMM dd, yyyy',
          'en-US',
        ),
        sortCode: this.form.value.sortCode,
        trackingNumber: trackingNumber.toUpperCase(),
        destination: this.form.value.destination,
        length,
        width,
        height,
        weight,
        uowType: 'Pallet',
      };
      return item;
    });

    this.submitRequest(newRecords);
  }

  updateValidations(fields: string[], validations: any[]): void {
    fields.forEach((field) => this.setCustomValidation(field, validations));
  }

  dimensionExceed(wwef: WWEF[], message: string): void {
    const body = `${message.replaceAll('.0', '')}<br/><br/>${CONST.DIMENSIONS_EXCEEDED.PROCEED}`;
    this.commonPopupUtils
      .openWarningModal({
        header: CONST.DIMENSIONS_EXCEEDED.HEADER,
        body: body,
        confirmButtonText: CONST.DIMENSIONS_EXCEEDED.CONFIRM_BUTTON,
        rejectButtonText: CONST.DIMENSIONS_EXCEEDED.REJECT_BUTTON,
        extraClass: 'large-confirm-btn',
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.button === BUTTON_CLICK.ACCEPT) {
          this.submitRequest(wwef, true);
        }
      });
  }

  formatValue(value: string): string {
    const numValue = Number(value);
    return value.includes('.') ? value : numValue.toFixed(1);
  }

  submitRequest(wwef: WWEF[], dimensionExceed = false): any {
    const trackingNumber = wwef[0]?.trackingNumber;
    const intercept = this.intercepts().find(
      (item) => item.trackingNumber === trackingNumber,
    );
    const isLocalIntercept = intercept?.interceptType === 'LOC';

    const weight = this.form.value.weight;
    const lb = this.form.value.lb;
    const revenueRecoveryRequest = {
      sortDate: formatDate(
        wwef[0]?.sortDate ?? new Date(),
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: wwef[0]?.sortCode,
      trackingNumber,
      intercept: !!(intercept && !isLocalIntercept),
      localIntercept: isLocalIntercept,
      sizeAudit: null,
      weightAudit: null,
      wWEF: {
        iweight: Number(weight),
        fweight: Number(lb),
        length: this.form.value.length,
        width: this.form.value.width,
        height: this.form.value.height,
        destCC: this.form.value.destination,
        pallet: !!this.form.value.pallet,
        wwef: dimensionExceed,
      },
    } as RevenueRecoveryRequest;
    const { length, width, height } = this.form.value;

    const wwefItem = revenueRecoveryRequest.wWEF as unknown as WWEFItem;
    const updateWWEF = [
      {
        ...wwef[0],
        length: this.formatValue(length),
        width: this.formatValue(width),
        height: this.formatValue(height),
        weight: `${wwefItem?.iweight}.${wwefItem?.fweight}`,
      } as unknown as WWEF,
    ];
    if (intercept && !dimensionExceed) {
      return this.openPackageInterceptPopup(
        revenueRecoveryRequest,
        updateWWEF,
        isLocalIntercept,
      );
    }
    this.getWWEF(revenueRecoveryRequest, updateWWEF);
  }

  getWWEF(revenueRecoveryRequest: RevenueRecoveryRequest, wwef: WWEF[]): void {
    this._revenueRecoveryService
      .getRevenueRecovery(revenueRecoveryRequest, 3)
      .pipe(
        take(1),
        map((response) => {
          const validations = [Validators.required];
          this.updateValidations(
            ['length', 'width', 'height', 'weight'],
            validations,
          );
          if (response?.status === 'WARNING') {
            this.dimensionExceed(wwef, response.message);
            return;
          }
          if (response?.code === 200) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
            const index = this.tableData().findIndex(
              (i) => i.trackingNumber === wwef[0]?.trackingNumber,
            );

            if (index > -1) {
              this.tableData.update((current) => {
                if (wwef[0]) {
                  current[index] = wwef[0];
                }
                return [...current];
              });
            } else {
              this.tableData.update((current) => {
                if (wwef[0]) {
                  return [{ ...wwef[0] }, ...current];
                } else {
                  return current;
                }
              });
            }
            this.dataSource.data = this.tableData();
            this.setSortCodeOption();
            this.setDateRangeValidation();
            this.form.reset({
              sortDate: this.commonUtils.getDateFromString(
                revenueRecoveryRequest.sortDate,
              ),
              length: '1.0',
              width: '1.0',
              height: '1.0',
            });
          }
        }),
      )
      .subscribe();
  }

  openPackageInterceptPopup(
    revenueRecoveryRequest: RevenueRecoveryRequest,
    formData: WWEF[],
    isLocalIntercept = false,
  ) {
    const dialogRef = this.dialog.open(
      PackageInterceptConfirmationModalComponent,
      {
        width: '24.4rem',
        disableClose: true,
        data: {
          trackingNumber: revenueRecoveryRequest.trackingNumber,
          isLocalIntercept,
        },
      },
    );
    const wwefItem = revenueRecoveryRequest.wWEF as unknown as WWEFItem;
    dialogRef?.afterClosed().subscribe((resp) => {
      if (resp === 'yes') {
        this.getWWEF(revenueRecoveryRequest, formData);
      } else {
        this.form.reset({
          sortDate: this.commonUtils.getDateFromString(
            revenueRecoveryRequest.sortDate,
          ),
          sortCode: revenueRecoveryRequest.sortCode,
          length: wwefItem.length,
          width: wwefItem.width,
          height: wwefItem.height,
          destination: wwefItem.destCC,
          weight: wwefItem.iweight,
          lb: wwefItem.fweight,
        });
      }
    });
  }

  get isFilterEnabled(): any {
    return (
      this.trackingNumber.formControl.value !== '' ||
      this.sortDate.formControl.value !== '' ||
      this.sortCode.ids.length > 0
    );
  }

  private createFilter(): (data: WWEF, filter: string) => boolean {
    return (data: WWEF, filter: string) => {
      const filters = JSON.parse(filter);

      return Object.keys(filters).every((filterKey) => {
        //Allows opening of row if filters are applied already
        if (filters[filterKey] === '') {
          return true;
        }
        return this.filterByColumn(filterKey, data, filters);
      });
    };
  }

  private filterByColumn(filterKey: string, data: WWEF, filters: WWEF): any {
    switch (filterKey) {
      case ColumnIds.SORT_DATE:
        if (filters.sortDate !== '') {
          const filteredStartDate = new Date(filters.sortDate);
          const dataDate = new Date(data.sortDate);
          if (dataDate.getTime() === filteredStartDate.getTime()) {
            return true;
          }
        }
        return false;
      case ColumnIds.SORT_CODE:
        return this.filterByTextColumn(filters, data, filterKey);

      default:
        return this.setDefaults(filters, data, filterKey);
    }
  }

  private setDefaults(filters: WWEF, data: WWEF, filterKey: string): any {
    const value = filters[filterKey as keyof WWEF];
    const rowValue = data[filterKey as keyof WWEF];
    const searchData = rowValue?.toString().toLowerCase() || '';
    const searchValue = value?.toString().toLowerCase();
    return searchData.includes(searchValue);
  }

  private setCustomValidation(field: string, validators: ValidatorFn[]): void {
    this.form.get(field)?.setValidators(validators);
    this.form.get(field)?.updateValueAndValidity();
  }
}
