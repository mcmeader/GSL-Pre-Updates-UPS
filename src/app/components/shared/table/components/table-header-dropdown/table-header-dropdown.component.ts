import type { OnChanges, OnInit } from '@angular/core';
import {
  Component,
  DestroyRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
import type { Items } from '@common-models/items.model';
import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonIcon,
  IonItem,
  IonItemGroup,
  IonPopover,
  IonRow,
} from '@ionic/angular/standalone';
import { filter } from 'rxjs';
import { STATUS_OPTIONS } from '../../../shared-constants';
import type { RequiredInputs } from './table-header-dropdown.model';

@Component({
  selector: 'app-table-header-dropdown',
  templateUrl: './table-header-dropdown.component.html',
  imports: [
    FormsModule,
    FormsModule,
    IonButton,
    IonButton,
    IonCheckbox,
    IonCheckbox,
    IonContent,
    IonIcon,
    IonIcon,
    IonItem,
    IonItem,
    IonItemGroup,
    IonItemGroup,
    IonPopover,
    IonRow,
    MatTooltipModule,
    ReactiveFormsModule,
    ReactiveFormsModule,
  ],
  styleUrls: ['./table-header-dropdown.component.scss'],
})
export class TableHeaderDropdownComponent implements OnInit, OnChanges {
  private readonly destroy = inject(DestroyRef);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly isSort = input(false);
  readonly popoverStyle = input({ maxWidth: 175, offsetX: -65 });
  readonly rightAlign = input(false);

  readonly checkboxesUpdated = output<string | string[]>();
  readonly dropdownChange = output<void>();

  readonly popover = viewChild.required<HTMLIonPopoverElement>('popover');

  readonly SELECT_ALL_LABEL = STATUS_OPTIONS.ALL_SELECTED;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;
  displayedTitle = STATUS_OPTIONS.ALL_SELECTED;

  checkedData!: Items[];
  isListVisible = false;
  popoverEvent: Event | null = null;
  selectAllModel = true;

  ngOnChanges(): void {
    if (this.requiredInputs().searchResults?.length > 0) {
      this.requiredInputs().searchResults.sort((a, b) =>
        a?.id.toUpperCase().localeCompare(b?.id.toUpperCase()),
      );
    }
  }

  ngOnInit(): void {
    this.requiredInputs()
      .resetData.asObservable()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((value) => value),
      )
      .subscribe(() => this.resetValues());
  }

  openSearchResultList(e: Event): void {
    this.popover().event = e;
    this.isListVisible = true;
  }

  selectAll(): void {
    setTimeout(() => {
      this.selectAllForCheckedColumn();
      this.updateCheckbox();
    });
  }

  updateCheckbox(): void {
    setTimeout(() => {
      this.handleCheckBoxSelection();
      this.displayedTitle = this.handleDropdownText();
      this.checkedData = this.requiredInputs().searchResults.filter(
        (value) => value.selected,
      );
      this.checkboxesUpdated.emit(this.transformData());
    });
  }

  get showTooltip(): any {
    const filteredData = this.requiredInputs().searchResults?.filter(
      (option) => option.selected,
    );
    return filteredData?.length > 1;
  }

  get toolTipText(): string {
    const filteredData = this.requiredInputs().searchResults?.filter(
      (option) => option.selected,
    );
    return filteredData?.map((option) => option.id).join(', ');
  }

  private handleCheckBoxSelection(): void {
    let selected = 0;
    this.requiredInputs().searchResults.forEach((el) => {
      if (el.selected) {
        selected++;
      }
    });
    this.selectAllModel =
      selected === this.requiredInputs().searchResults.length;
  }

  private handleDropdownText(): string {
    const filteredData = this.requiredInputs().searchResults.filter(
      (option) => option.selected,
    );
    switch (true) {
      case filteredData.length == 0:
        return '';
      case filteredData.length == 1:
        return filteredData.map((option) => option.id)[0] ?? '';
      case filteredData.length === this.requiredInputs().searchResults.length:
        return STATUS_OPTIONS.ALL_SELECTED;
      default:
        return STATUS_OPTIONS.SOME_SELECTED;
    }
  }

  private resetValues(): void {
    this.requiredInputs().searchResults.forEach((value) => {
      value.selected = true;
    });
    this.selectAllModel = true;
    this.displayedTitle = this.STATUS_OPTIONS.ALL_SELECTED;
  }

  private selectAllForCheckedColumn(): void {
    this.requiredInputs().searchResults.forEach((item) => {
      item.selected = this.selectAllModel;
    });
  }

  private transformData(): any {
    let transformedResults;
    switch (true) {
      case this.selectAllModel:
        transformedResults = '';
        break;
      case this.checkedData.length === 0:
        transformedResults = 'n/a';
        break;
      default:
        transformedResults = this.checkedData.map((value) => value.id);
        break;
    }
    return transformedResults;
  }
}
