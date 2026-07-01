import type { OnChanges, SimpleChanges } from '@angular/core';
import { Component, inject, input, output, signal } from '@angular/core';
import type { AbstractControl } from '@angular/forms';
import { FormsModule, NgControl } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonCol,
  IonIcon,
  IonInput,
  IonItem,
  IonList,
  IonRow,
} from '@ionic/angular/standalone';
import { FormControlBase } from '@shared/form/form-base';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { formNgConnector } from '@shared/form/form-ng-connector';
import { STATUS_OPTIONS } from '@shared/shared-constants';
import type { TwoColumnFormData } from '../group.model';
import type { RequiredInputs } from './column-form.model';
import { LocationGroup } from '@models/admin/location-admin.model';

@Component({
  selector: 'app-column-form',
  templateUrl: './column-form.component.html',
  styleUrls: ['./column-form.component.scss'],
  imports: [
    FormCheckboxComponent,
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardTitle,
    IonCol,
    IonIcon,
    IonInput,
    IonItem,
    IonList,
    IonRow,
  ],
})
export class ColumnFormComponent
  extends FormControlBase<TwoColumnFormData>
  implements OnChanges
{
  private readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });

  readonly requiredInputs = input.required<RequiredInputs>();

  readonly emitAssignUnassign = output<TwoColumnFormData[]>();
  readonly emitCheckboxesSelected = output<boolean>();

  items = input<any[]>([]);
  filteredItems = signal<TwoColumnFormData[]>([]);

  readonly SELECT_TEXT = STATUS_OPTIONS.ALL_SELECTED;

  searchValue!: string;
  allSelected = false;
  isButtonDisabled = true;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items']) {
      const incomingItems = (this.items() as TwoColumnFormData[]) ?? [];
      this.filteredItems.set(incomingItems);

      const selectedCount = incomingItems.filter(
        (item) => !!item.selected,
      ).length;
      this.allSelected =
        incomingItems.length > 0 && selectedCount === incomingItems.length;
      this.isButtonDisabled = selectedCount === 0;
    }

    if (
      changes['data'] &&
      !changes['data'].firstChange &&
      changes['data'].currentValue
    ) {
      this.allSelected = false;
      this.isButtonDisabled = true;
    }
  }

  onAllSelect(): void {
    const source = (this.control?.value ?? []) as TwoColumnFormData[];
    if (!source.length) return;

    // Determine target state from current values to avoid double-toggle issues.
    const shouldSelectAll = !source.every((item) => !!item.selected);
    this.allSelected = shouldSelectAll;

    const updatedRows = source.map((item) => ({
      ...item,
      selected: shouldSelectAll,
    }));

    this.filteredItems.set(updatedRows);
    this.setValue([...(updatedRows ?? [])] as any);
    this.updateControlAndEmit();
  }

  onCheckboxChanges(): void {
    this.updateControlAndEmit();
  }

  private updateControlAndEmit(): void {
    if (!this.control?.value) return;

    // Update form control value to trigger change detection
    this.setValue([...(this.control.value ?? [])] as any);

    // Track selection state
    const selectedCount = (this.control.value ?? []).filter(
      (item: TwoColumnFormData) => item.selected,
    ).length;
    const totalCount = (this.control.value ?? []).length;

    // Update all-selected state
    this.allSelected = selectedCount === totalCount && totalCount > 0;
    this.isButtonDisabled = selectedCount === 0;

    // Emit to parent
    this.emitCheckboxesSelected.emit(this.isButtonDisabled);
  }

  search(serachData: string): void {
    this.searchValue = serachData.trim();

    const source = (this.items() as TwoColumnFormData[]) ?? [];
    if (!serachData) {
      this.filteredItems.set([...source]);
      return;
    }

    const lowerSearch = this.searchValue.toLowerCase();
    this.filteredItems.set(
      source.filter((item) =>
        (item?.data?.code ?? '').toLowerCase().includes(lowerSearch),
      ),
    );
  }

  clearSearch(): void {
    this.searchValue = '';
    this.filteredItems.set((this.items() as TwoColumnFormData[]) ?? []);
  }

  onAssignUnassignClick(): void {
    const selectedItems = (this.control?.value ?? []).filter(
      (item: LocationGroup) => item.selected,
    );
    this.emitAssignUnassign.emit(selectedItems);
  }

  get showAltSearch(): any {
    return this.searchValue?.length > 0;
  }

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
  }

  protected override get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }
}
