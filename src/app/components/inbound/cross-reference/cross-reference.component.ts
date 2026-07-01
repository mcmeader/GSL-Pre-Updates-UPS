import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, map, switchMap } from 'rxjs';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { CrossReferenceService } from 'src/app/core/services/inbound/cross-reference/cross-reference.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { Intercept } from '../../shared/intercept';
import { TableComponent } from '../../shared/table/components/table/table.component';
import {
  COLUMN_CONFIG,
  ColumnIds,
  CONST,
  CrossReference,
  FORM_CONTROLS,
} from './cross-reference.constants';

@Component({
  selector: 'app-cross-reference',
  templateUrl: './cross-reference.component.html',
  styleUrls: ['./cross-reference.component.scss'],
  standalone: false,
})
export class CrossReferenceComponent extends Intercept implements OnInit {
  private userService = inject(UserService);

  @ViewChild('childTable') childTable!: TableComponent; // Reference to the child component

  readonly ColumnIds = ColumnIds;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly FORM_CONTROLS = FORM_CONTROLS;
  readonly tableData = signal<CrossReference[]>([]);

  private readonly _crossReference = inject(CrossReferenceService);
  private readonly _commonUtils = inject(CommonUtils);

  readonly CONST = {
    ...CONST,
  };

  crossReferenceForm!: FormGroup;
  isInvalid = signal(false);
  isSame = signal(false);
  isFormSubmitted = false;
  readonly destroy = inject(DestroyRef);

  constructor(private fb: FormBuilder) {
    super();
  }

  /**
   * OnInit Lifecycle hook
   *
   * @memberof CrossReferenceComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        switchMap(() => {
          this.resetState();
          return this.getIntercepts();
        }),
      )
      .subscribe();
  }
  resetState() {
    this.tableData.set([]);
    if (this.childTable) {
      this.childTable.dataSource.data = [...(this.tableData() || [])];
      this.resetValidationFlag();
    }
  }

  /**
   * init form with form controls
   *
   * @memberof CrossReferenceComponent
   */
  initForm() {
    this.crossReferenceForm = this.fb.group({
      [FORM_CONTROLS.OLD]: ['', Validators.required],
      [FORM_CONTROLS.NEW]: ['', Validators.required],
    });
  }
  /**
   * submit form when submit is click
   *
   * @memberof CrossReferenceComponent
   */
  submit() {
    const oldTrackingNumber: string =
      this.crossReferenceForm.value[FORM_CONTROLS.OLD];
    const newTrackingNumber: string =
      this.crossReferenceForm.value[FORM_CONTROLS.NEW];

    if (oldTrackingNumber === newTrackingNumber) {
      this.isSame.set(true);
      return;
    }

    const hasIntercept = this.intercepts().some(
      (val) => val.trackingNumber === oldTrackingNumber,
    );
    if (!hasIntercept) {
      this._crossReference
        .crossReference(this.crossReferenceForm.value)
        .pipe(
          finalize(() => (this.isFormSubmitted = false)),
          map((response) => {
            if (response?.status === 'success') {
              if (this.childTable && this.childTable?.dataSource) {
                const tableData =
                  (this.childTable.dataSource?.data as CrossReference[]) || [];
                this.childTable.dataSource.data = [
                  {
                    oldTrackingNumber,
                    newTrackingNumber,
                  },
                  ...tableData,
                ];
                this.tableData.set(
                  this.childTable.dataSource.data as CrossReference[],
                );
              }
              this.crossReferenceForm.reset();
              return;
            }
            this.isInvalid.set(true);
          }),
        )
        .subscribe(() => {
          this.isFormSubmitted = true;
        });
    } else {
      this._commonUtils.updateInterceptError(oldTrackingNumber);
    }
  }

  openSuccessModal() {
    const oldHighlightedTrackingNumber = this.getBoldTrackingNumber(
      this.crossReferenceForm.value[FORM_CONTROLS.OLD],
      this.crossReferenceForm.value[FORM_CONTROLS.NEW],
    );
    const newHighlightedTrackingNumber = this.getBoldTrackingNumber(
      this.crossReferenceForm.value[FORM_CONTROLS.NEW],
      this.crossReferenceForm.value[FORM_CONTROLS.OLD],
    );

    this.commonUtils.openWarningModal({
      header: CONST.SUCCESS_MODAL.HEADER,
      body: `${CONST.OLD}: ${oldHighlightedTrackingNumber}  </br> ${CONST.NEW}: ${newHighlightedTrackingNumber}`,
      confirmButtonText: CONST.SUCCESS_MODAL.CONFIRM_BUTTON,
      rejectButtonText: CONST.SUCCESS_MODAL.REJECT_BUTTON,
      extraClass: 'large-confirm-btn',
    });
  }
  /**
   * get bold tracking number on diffrent character
   *
   * @memberof CrossReferenceComponent
   */
  getBoldTrackingNumber(currentText: string, matchText: string) {
    const result = currentText
      .split('')
      .map((text, index: number) => {
        if (!matchText.includes(text, index)) {
          return `<b>${text}</b>`;
        }
        return text;
      })
      .join('');
    return result;
  }

  /**
   * reset validation flag when form value is changed
   *
   * @memberof CrossReferenceComponent
   */
  resetValidationFlag() {
    this.isInvalid.set(false);
    this.isSame.set(false);
  }
}
