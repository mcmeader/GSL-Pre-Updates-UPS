import type { OnInit } from '@angular/core';
import {
  Component,
  DestroyRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonButton, IonCard, IonCol, IonRow } from '@ionic/angular/standalone';
import { UserService } from '@services/admin/user/user.service';
import { CrossReferenceService } from '@services/inbound/cross-reference/cross-reference.service';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { Intercept } from '@shared/intercept';
import { TableComponent } from '@table-components/table/table.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { finalize, map, switchMap } from 'rxjs';
import type { CrossReference } from './cross-reference.constants';
import {
  COLUMN_CONFIG,
  ColumnIds,
  CONST,
  FORM_CONTROLS,
} from './cross-reference.constants';

@Component({
  selector: 'app-cross-reference',
  templateUrl: './cross-reference.component.html',
  styleUrls: ['./cross-reference.component.scss'],
  imports: [
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCard,
    IonCol,
    IonRow,
    ReactiveFormsModule,
    TableComponent,
  ],
})
export class CrossReferenceComponent extends Intercept implements OnInit {
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _crossReference = inject(CrossReferenceService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);

  readonly childTable = viewChild.required<TableComponent>('childTable');

  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = {
    ...CONST,
  };
  readonly FORM_CONTROLS = FORM_CONTROLS;

  readonly tableData = signal<CrossReference[]>([]);
  isInvalid = signal(false);
  isSame = signal(false);

  readonly ColumnIds = ColumnIds;
  crossReferenceForm!: FormGroup;
  isFormSubmitted = false;

  readonly displayedColumns = Object.values(ColumnIds);

  constructor() {
    super();
  }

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

  getBoldTrackingNumber(currentText: string, matchText: string): any {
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

  initForm(): void {
    this.crossReferenceForm = this.fb.group({
      [FORM_CONTROLS.OLD]: ['', Validators.required],
      [FORM_CONTROLS.NEW]: ['', Validators.required],
    });
  }

  openSuccessModal(): void {
    const oldHighlightedTrackingNumber = this.getBoldTrackingNumber(
      this.crossReferenceForm.value[FORM_CONTROLS.OLD],
      this.crossReferenceForm.value[FORM_CONTROLS.NEW],
    );
    const newHighlightedTrackingNumber = this.getBoldTrackingNumber(
      this.crossReferenceForm.value[FORM_CONTROLS.NEW],
      this.crossReferenceForm.value[FORM_CONTROLS.OLD],
    );

    this.commonPopupUtils.openWarningModal({
      header: CONST.SUCCESS_MODAL.HEADER,
      body: `${CONST.OLD}: ${oldHighlightedTrackingNumber}  </br> ${CONST.NEW}: ${newHighlightedTrackingNumber}`,
      confirmButtonText: CONST.SUCCESS_MODAL.CONFIRM_BUTTON,
      rejectButtonText: CONST.SUCCESS_MODAL.REJECT_BUTTON,
      extraClass: 'large-confirm-btn',
    });
  }

  resetState(): void {
    this.tableData.set([]);
    const childTable = this.childTable();
    if (childTable) {
      childTable.dataSource.data = [...(this.tableData() || [])];
      this.resetValidationFlag();
    }
  }

  resetValidationFlag(): void {
    this.isInvalid.set(false);
    this.isSame.set(false);
  }

  submit(): void {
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
              const childTable = this.childTable();
              if (childTable && childTable?.dataSource) {
                const tableData =
                  (childTable.dataSource?.data as CrossReference[]) || [];
                childTable.dataSource.data = [
                  {
                    oldTrackingNumber,
                    newTrackingNumber,
                  },
                  ...tableData,
                ];
                this.tableData.set(
                  childTable.dataSource.data as CrossReference[],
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
}
