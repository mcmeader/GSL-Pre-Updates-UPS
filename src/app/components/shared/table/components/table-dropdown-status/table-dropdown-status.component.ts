import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject, input, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatTooltip } from '@angular/material/tooltip';
import type { Items } from '@common-models/items.model';
import {
  IonCheckbox,
  IonCol,
  IonItem,
  IonItemGroup,
  IonRow,
} from '@ionic/angular/standalone';
import { filter } from 'rxjs';
import {
  STATUS_OPTIONS,
  STOP_TYPE_OPTIONS,
  STOP_TYPES,
} from '../../../shared-constants';
import { IDO_ICONS } from './table-dropdown-status.constants';
import type { RequiredInputs } from './table-dropdown-status.model';

@Component({
  selector: 'app-table-dropdown-status',
  templateUrl: './table-dropdown-status.component.html',
  styleUrls: ['./table-dropdown-status.component.scss'],
  imports: [
    FormsModule,
    IonCheckbox,
    IonItem,
    IonItemGroup,
    IonRow,
    IonCol,
    MatTooltip,
  ],
})
export class TableDropdownStatusComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly dropdownWidth = input(100);

  dropdownChange = output<string>();
  emitStatusChange = output<string | boolean | unknown[]>();

  readonly ImageOptions = STATUS_OPTIONS;
  readonly SELECT_ALL = STATUS_OPTIONS.ALL_SELECTED;
  readonly StopTypeImageOptions = STOP_TYPE_OPTIONS;

  checkedData!: Items[];
  allOptionsSelected = true;
  displayedData = this.ImageOptions.ALL_SELECTED;
  statusOptions: Items[] = [...IDO_ICONS];
  stopTypeOptions: Items[] = [...STOP_TYPES];

  ngOnInit(): void {
    this.requiredInputs()
      .resetData.asObservable()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((value) => value),
      )
      .subscribe(() => this.resetValues());

    this.statusOptions = JSON.parse(JSON.stringify(IDO_ICONS));
  }

  onAllSelect(): void {
    setTimeout(() => {
      this.selectAllForCheckedColumn();
      this.statusChange();
    });
  }

  statusChange(): void {
    setTimeout(() => {
      this.handleCheckBoxSelection();
      this.displayedData = this.handleDropdownText();
      this.checkedData = this.statusOptions.filter((value) => value.selected);
      this.emitStatusChange.emit(this.transformData());
    });
  }

  updateDropdown(): void {
    this.dropdownChange.emit('');
  }

  get showTooltip(): any {
    const filteredData = this.statusOptions?.filter(
      (option) => option.selected,
    );
    return filteredData?.length > 1;
  }

  get toolTipText(): any {
    const filteredData = this.statusOptions?.filter(
      (option) => option.selected,
    );
    return filteredData
      ?.map((option) => {
        return option.id;
      })
      .join(', ');
  }

  private handleCheckBoxSelection(): void {
    let selected = 0;

    this.statusOptions.forEach((el) => {
      if (el.selected) {
        selected++;
      }
    });
    this.allOptionsSelected = selected === this.statusOptions.length;
  }

  private handleDropdownText(): string {
    const filteredData = this.statusOptions.filter((option) => option.selected);
    switch (true) {
      case filteredData.length == 0:
        return '';
      case filteredData.length == 1:
        return filteredData.map((option) => option.id)[0] ?? '';
      case filteredData.length === this.statusOptions.length:
        return STATUS_OPTIONS.ALL_SELECTED;
      default:
        return STATUS_OPTIONS.SOME_SELECTED;
    }
  }

  private resetValues(): void {
    this.statusOptions.forEach((value) => {
      value.selected = true;
    });
    this.stopTypeOptions.forEach((value) => {
      value.selected = true;
    });
    this.allOptionsSelected = true;
    this.displayedData = this.ImageOptions.ALL_SELECTED;
    this.requiredInputs().data.ids = [];
    this.requiredInputs().showDropdown = false;
  }

  private selectAllForCheckedColumn(): void {
    this.statusOptions.forEach((item) => {
      item.selected = this.allOptionsSelected;
    });
  }

  private transformData(): any {
    switch (true) {
      case this.allOptionsSelected:
        return '';
      case this.checkedData.length === 0:
        return 'n/a';
      default:
        return this.checkedData[0]?.id === STATUS_OPTIONS.ACTIVE;
    }
  }
}
