import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { filter, map, mergeMap, of, Subject, switchMap, take } from 'rxjs';
import { SpecialCharacters } from 'src/app/core/enums';
import { UserAdmin } from 'src/app/core/models/admin';
import { RecentScans } from 'src/app/core/models/exceptions/exceptions-building-scan.model';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TrackingNumberValidatorUtil } from 'src/app/core/utils/tracking-number/tracking-number-validator.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import { IMAGE_SRC, VALIDATION_MESSAGE } from '../../shared/shared-constants';
import {
  BUILDING_SCAN_LABEL,
  ColumnIds,
  ColumnText,
  SCAN_TYPE_OPTIONS,
  ScanTypes,
} from './building-scan.constants';

@Component({
  selector: 'app-building-scan',
  templateUrl: './building-scan.component.html',
  styleUrls: ['./building-scan.component.scss'],
  standalone: false,
})
export class BuildingScanComponent implements OnInit {
  destroy = inject(DestroyRef);
  private userService = inject(UserService);

  readonly CONSTANTS = {
    ...BUILDING_SCAN_LABEL,
    ...VALIDATION_MESSAGE,
  };
  readonly SpecialCharacters = SpecialCharacters;
  readonly scanTypes = ScanTypes;
  readonly IMAGES = IMAGE_SRC;
  readonly COLUMNTEXT = ColumnText;

  addBuildingScanForm!: FormGroup;
  dataSource = new MatTableDataSource<RecentScans>();
  scanTypeOptions = SCAN_TYPE_OPTIONS.slice().sort((a, b) =>
    a.label.localeCompare(b.label),
  );
  displayedColumns = Object.values(ColumnIds);

  minDate: Date = this.startOfDay(new Date());
  nextDate: Date = this.addDays(this.minDate, 1);
  max20Day: Date = this.addDays(this.minDate, 20);
  max60Day: Date = this.addDays(this.minDate, 60);

  maxDate: Date = this.max20Day;
  futureDate: Date = this.max60Day; // Upper bound for FUTURE_DAY picker
  minFutureDate: Date = this.minDate;
  currentUser!: UserAdmin;
  destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    public readonly commonUtils: CommonUtils,
    private readonly exceptionService: ExceptionsService,
    private readonly trackNoValidator: TrackingNumberValidatorUtil,
  ) {}

  /**
   * Angular lifecycle hook: initializes the component.
   * - Fetches recent scans and populates table `dataSource`.
   * - Builds the reactive form.
   * - Subscribes to form control changes to reactively enable/disable fields and set date limits.
   */
  ngOnInit() {
    this.getRecentScans();
    this.initForm();
    this.subscribes();
  }

  /**
   * Enables or disables a specific form control in `addBuildingScanForm`.
   * @param field - Control name to toggle (e.g., 'loadDate', 'detail', 'futureDate').
   * @param isEnabled - When true, enables the control; otherwise disables it. Defaults to false.
   */
  enableDisableFormControl(field: string, isEnabled = false) {
    const formControl = this.addBuildingScanForm.get(field);
    isEnabled ? formControl?.enable() : formControl?.disable();
  }

  /**
   * Clears the form by:
   * - Disabling actionable controls.
   * - Resetting all form values and statuses.
   * Useful after submit, cancel, or when user confirms via warning modal.
   */
  clearForm() {
    this.enableDisableFormControl('loadDate');
    this.enableDisableFormControl('detail');
    this.enableDisableFormControl('futureDate');
    this.addBuildingScanForm.reset();
  }

  /**
   * Opens a warning dialog prompting the user to confirm clearing the form.
   * On ACCEPT, the form is cleared via `clearForm()`.
   * Side-effect: Modal interaction and potential form reset.
   */
  openWarningDialog() {
    this.commonUtils
      .openWarningModal({
        header: this.CONSTANTS.MODAL.HEADER,
        body: this.CONSTANTS.MODAL.BODY,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.clearForm();
        }
      });
  }

  /** Submits the building scan data to the backend service.
   * 1. Formats the reactive form payload using `formatForm()`.
   * 2. Calls the `createBuildingScan` API.
   * 3. If the API returns errors:
   *    - Displays the first error message in an error banner.
   *    - Opens the "Do Not Process" modal with the error details.
   *    - Returns the original API response after the modal is closed.
   * 4. If no errors are returned:
   *    - Continues with the successful response.
   * 5. On successful completion:
   *    - Displays a success banner.
   *    - Refreshes the recent scans table.
   *    - Resets the form after a short delay.
   */
  submitBuildingScan() {
    this.exceptionService
      .createBuildingScan(this.formatForm())
      .pipe(
        take(1),
        switchMap((returnVal) => {
          if (returnVal.errors) {
            const errors = returnVal.errors ?? [];

            // Separate ws.scan errors from the rest
            const visibleErrors = errors.filter(
              (e: any) =>
                typeof e?.message !== 'string' ||
                !e.message.toLowerCase().includes('ws.scan.geofence.failed'),
            );

            if (visibleErrors.length > 0) {
              const errorMessage =
                visibleErrors[0].message ??
                errors[0]?.message ??
                'Unknown error';
              this.commonUtils.updateBannerType400Error(errorMessage);

              this.getRecentScans();
              return this.commonUtils
                .openDoNotProcessModal(errors)
                .afterClosed()
                .pipe(
                  take(1),
                  map(() => ({ success: false })),
                );
            }

            this.getRecentScans();
            return of({ success: true });
          } else {
            this.getRecentScans();
            return of({ success: true });
          }
        }),
      )

      .subscribe(({ success }) => {
        if (!success) {
          return;
        }

        // Success banner is shown for real success and for suppressed-only (ws.scan) error cases
        this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);

        setTimeout(() => {
          this.getRecentScans();
          this.addBuildingScanForm.reset();
        }, 1000);
      });
  }

  /**
   * Updates the UI and form state based on the selected scan type.
   * - DESTINATION: Clears fields and disables date/detail controls.
   * - DRIVER_LOAD: Sets `maxDate` to 20 days, enables `loadDate` and `detail`, clears fields.
   * - FUTURE_DAY: Sets `maxDate` to 60 days, computes a `futureDate`, enables `loadDate` and `futureDate`, clears fields.
   * Side-effects: Date bounds, field enable/disable, form resets of related inputs.
   */
  updateScanType() {
    const value = this.addBuildingScanForm.get('scanType')?.value;
    const today = this.startOfDay(new Date());
    switch (value) {
      case this.scanTypes.DESTINATION:
        this.maxDate = this.max20Day; // or leave as-is if not needed here
        this.clearExistingFields({ skipFutureDate: true });
        this.enableDisableFormControl('loadDate', false);
        this.enableDisableFormControl('detail', false);
        this.enableDisableFormControl('futureDate', false);
        this.addBuildingScanForm
          .get('futureDate')
          ?.patchValue(null, { emitEvent: false });
        break;
      case this.scanTypes.DRIVER_LOAD:
        this.maxDate = this.max20Day;
        this.clearExistingFields({ skipFutureDate: true });
        this.enableDisableFormControl('loadDate', true);
        this.enableDisableFormControl('detail', true);
        this.enableDisableFormControl('futureDate', false);
        this.addBuildingScanForm
          .get('futureDate')
          ?.patchValue(this.addBuildingScanForm.get('loadDate')?.value, {
            emitEvent: false,
          });
        break;
      case this.scanTypes.FUTURE_DAY:
        this.maxDate = this.max60Day;
        this.clearExistingFields({ skipFutureDate: true });
        this.enableDisableFormControl('detail', false);

        this.enableDisableFormControl('loadDate', true);
        this.enableDisableFormControl('futureDate', true);
        // Set FUTURE_DAY defaults
        this.minFutureDate = this.addDays(today, 1); // FUTURE_DAY must be at least tomorrow
        this.futureDate = this.addDays(today, 20); // upper bound window
        this.addBuildingScanForm
          .get('futureDate')
          ?.patchValue(this.nextDate, { emitEvent: false }); // initial pick = tomorrow
        break;
    }
  }

  /**
   * Initializes the reactive form with validation rules and default values.
   * Also disables `loadDate`, `detail`, and `futureDate` controls initially.
   * Validators:
   * - `scanType`, `loop`, `trackingNumber`, `detail` required with max-length constraints.
   * - Cross-field validator from `TrackingNumberValidatorUtil` on `trackingNumber`.
   */
  private initForm() {
    this.addBuildingScanForm = this.fb.group(
      {
        scanType: [null, Validators.required],
        loop: [null, [Validators.required, Validators.maxLength(3)]],
        trackingNumber: [null, [Validators.required]],
        loadDate: [this.minDate],
        detail: [null, [Validators.required, Validators.maxLength(11)]],
        futureDate: [this.nextDate],
      },
      {
        validators:
          this.trackNoValidator.trackingNumberValidator('trackingNumber'),
      },
    );
    this.enableDisableFormControl('loadDate');
    this.enableDisableFormControl('detail');
    this.enableDisableFormControl('futureDate');
  }

  /**
   * Subscribes to form control changes for `scanType` and `loadDate`.
   * - `scanType` change: toggles control enablement and adjusts date windows (20 or 60 days).
   * - `loadDate` change (in FUTURE_DAY): recomputes `minFutureDate` and `futureDate` based on selected load date.
   * Unsubscribes automatically via `destroy$` on component destroy.
   */
  private subscribes() {
    this.addBuildingScanForm
      .get('scanType')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((value) => {
        if (value == this.scanTypes.DRIVER_LOAD) {
          this.maxDate = this.max20Day;
          this.enableDisableFormControl('loadDate', true);
          this.enableDisableFormControl('detail', true);
          this.enableDisableFormControl('futureDate', false);
        } else if (value == this.scanTypes.FUTURE_DAY) {
          this.maxDate = this.max60Day;
          const currentDate = new Date();
          this.futureDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() + 20,
          );
          this.enableDisableFormControl('detail', false);
          this.enableDisableFormControl('loadDate', true);
          this.enableDisableFormControl('futureDate', true);
        } else {
          this.enableDisableFormControl('detail', false);
          this.enableDisableFormControl('loadDate', false);
          this.enableDisableFormControl('futureDate', false);
        }
      });

    this.addBuildingScanForm
      .get('loadDate')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((value) => {
        const selectedScanType =
          this.addBuildingScanForm.get('scanType')?.value;
        if (selectedScanType == this.scanTypes.FUTURE_DAY) {
          const selectedLoadDate =
            value !== null ? new Date(value) : new Date();

          this.minFutureDate = this.addDays(selectedLoadDate, 1); // force tomorrow
          this.futureDate = this.addDays(selectedLoadDate, 20);

          this.addBuildingScanForm
            .get('futureDate')
            ?.patchValue(this.minFutureDate, { emitEvent: false });
        }
      });

  }

  /**
   * Fetches recent scans for the current user and populates the table `dataSource`.
   * Flow:
   * - Resolves `UserService` via `serviceProvider`.
   * - Gets current user (`getCurrentUser$`), assigns `currentUser`.
   * - Calls exception API `getRecentScans(location)` and updates:
   *   - Resets `addBuildingScanForm`.
   *   - Sets `dataSource.data` with `recentBuildingScans`.
   * Unsubscribes via `destroy$`.
   */
  private getRecentScans() {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user): user is UserAdmin => !!user),
        mergeMap((user) => {
          this.currentUser = user;
          return this.exceptionService
            .getRecentScans(user?.location ?? '')
            .pipe(
              map((GetRecentScans) => {
                this.addBuildingScanForm.reset();
                this.dataSource.data =
                  GetRecentScans?.response?.recentBuildingScans;
              }),
            );
        }),
      )
      .subscribe();
  }

  /**
   * Formats the form payload prior to submission.
   * - Converts `loadDate`/`futureDate` to backend-formatted strings via `commonUtils.getFormattedDate`.
   * - Preserves other fields from the raw form value (includes disabled controls).
   * @returns The formatted request body for `createBuildingScan`.
   */
  private formatForm() {
    const form = this.addBuildingScanForm.getRawValue();
    return {
      ...form,
      loadDate: form.loadDate
        ? this.commonUtils.getFormattedDate(form.loadDate)
        : null,
      futureDate: form.futureDate
        ? this.commonUtils.getFormattedDate(form.futureDate)
        : null,
    };
  }

  /**
   * Resets non-scan-type fields to their default values and clears user input.
   * Purpose:
   * - Prevents sending stale/errant values from a previously selected scan type.
   * Behavior:
   * - Sets `loop`, `trackingNumber`, `detail` to `null`.
   * - Resets `loadDate` to `minDate` and `futureDate` to `nextDate`.
   * - Marks all affected controls (`loop`, `trackingNumber`, `loadDate`, `detail`, `futureDate`)
   *   as `untouched` and `pristine` to clear validation and UI state.
   * Side-effects:
   * - Updates form control values and state flags; does not alter `scanType`.
   */
  clearExistingFields(opts?: { skipFutureDate?: boolean }) {
    //Clear all fields so an errant field for a different type isn't sent in POST request
    this.addBuildingScanForm.get('loop')?.setValue(null);
    this.addBuildingScanForm.get('trackingNumber')?.setValue(null);
    this.addBuildingScanForm.get('loadDate')?.setValue(this.minDate);
    this.addBuildingScanForm.get('detail')?.setValue(null);
    if (!opts?.skipFutureDate) {
      // Only keep this if you truly want the default to be nextDate most of the time.
      this.addBuildingScanForm.get('futureDate')?.setValue(this.nextDate);
    }
    ['loop', 'trackingNumber', 'loadDate', 'detail', 'futureDate'].forEach(
      (c) => {
        this.addBuildingScanForm.get(c)?.markAsUntouched();
        this.addBuildingScanForm.get(c)?.markAsPristine();
      },
    );
  }

  /**
   * Trims whitespace from the `trackingNumber` input.
   * Behavior:
   * - Reads the current value of `trackingNumber`, removes leading/trailing whitespace,
   *   and writes the trimmed result back into the control.
   * Preconditions:
   * - `addBuildingScanForm` initialized; `trackingNumber` control exists and is string-like.
   * Side-effects:
   * - Mutates the `trackingNumber` control value (no status/state changes).
   */
  trimTrackingInput() {
    const current = this.addBuildingScanForm.get('trackingNumber')?.value;
    if (current == null) {
      return;
    }

    this.addBuildingScanForm
      .get('trackingNumber')
      ?.setValue(current.trim().toUpperCase(), { emitEvent: false });
  }

  private startOfDay(d: Date | number | string): Date {
    const date = new Date(d);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  private addDays(d: Date, days: number): Date {
    const n = new Date(d);
    n.setDate(n.getDate() + days);
    n.setHours(0, 0, 0, 0);
    return n;
  }
}
