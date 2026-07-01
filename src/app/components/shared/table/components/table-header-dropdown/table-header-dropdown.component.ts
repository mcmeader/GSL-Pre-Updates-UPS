import { NgClass, NgStyle } from '@angular/common';
import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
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
import { BehaviorSubject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Items } from 'src/app/core/models/common/items.model';
import { IMAGE_SRC, STATUS_OPTIONS } from '../../../shared-constants';
@Component({
  selector: 'app-table-header-dropdown',
  templateUrl: './table-header-dropdown.component.html',
  imports: [
    IonRow,
    IonButton,
    NgClass,
    IonIcon,
    IonItem,
    IonItemGroup,
    NgStyle,
    IonCheckbox,
    ReactiveFormsModule,
    FormsModule,
    IonPopover,
    IonContent,
    NgClass,
    IonItem,
    IonButton,
    IonItemGroup,
    NgStyle,
    IonIcon,
    IonCheckbox,
    ReactiveFormsModule,
    FormsModule,
    MatTooltipModule,
  ],
  styleUrls: ['./table-header-dropdown.component.scss'],
})
export class TableHeaderDropdownComponent implements OnInit, OnChanges {
  @Input({ required: true }) columnText!: string;
  @Input({ required: true }) searchResults!: Items[];
  @Input({ required: true }) showDropdown!: boolean;
  @Input({ required: true }) resetData!: BehaviorSubject<boolean>;
  @Input() displayedTitle = STATUS_OPTIONS.ALL_SELECTED;
  @Input() textInputWidth = 100;
  @Input() rightAlign = false;
  @Input() isSort = false;
  @Input() popoverStyle = { maxWidth: 175, offsetX: -65 };

  @Output() checkboxesUpdated = new EventEmitter<string | string[]>();
  @Output() dropdownChange = new EventEmitter<string>();
  @Output() sortChange = new EventEmitter();

  destroy = inject(DestroyRef);

  @ViewChild('popover') popover!: HTMLIonPopoverElement;

  readonly IMAGES = IMAGE_SRC;
  readonly SELECT_ALL_LABEL = STATUS_OPTIONS.ALL_SELECTED;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;
  selectAllModel = true;
  checkedData!: Items[];
  popoverEvent: Event | null = null;
  isListVisible = false;
  ngOnInit(): void {
    this.resetData
      .asObservable()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((value) => value),
      )
      .subscribe(() => this.resetValues());
  }

  ngOnChanges(): void {
    if (this.searchResults?.length > 0) {
      this.searchResults.sort((a, b) =>
        a?.id.toUpperCase().localeCompare(b?.id.toUpperCase()),
      );
    }
  }

  selectAll() {
    setTimeout(() => {
      this.selectAllForCheckedColumn();
      this.updateCheckbox();
    });
  }
  updateCheckbox() {
    setTimeout(() => {
      this.handleCheckBoxSelection();
      this.displayedTitle = this.handleDropdownText();
      this.checkedData = this.searchResults.filter((value) => value.selected);
      this.checkboxesUpdated.emit(this.transformData());
    });
  }
  updateDropdown() {
    this.dropdownChange.emit('');
  }

  get toolTipText() {
    const filteredData = this.searchResults?.filter(
      (option) => option.selected,
    );
    return filteredData?.map((option) => option.id).join(', ');
  }

  get showTooltip() {
    const filteredData = this.searchResults?.filter(
      (option) => option.selected,
    );
    return filteredData?.length > 1;
  }

  private transformData() {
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
  private handleDropdownText() {
    const filteredData = this.searchResults.filter((option) => option.selected);
    switch (true) {
      case filteredData.length == 0:
        return '';
      case filteredData.length == 1:
        return filteredData.map((option) => option.id)[0];
      case filteredData.length === this.searchResults.length:
        return STATUS_OPTIONS.ALL_SELECTED;
      default:
        return STATUS_OPTIONS.SOME_SELECTED;
    }
  }
  private handleCheckBoxSelection(): void {
    let selected = 0;
    this.searchResults.forEach((el) => {
      if (el.selected) {
        selected++;
      }
    });
    this.selectAllModel = selected === this.searchResults.length;
  }
  private selectAllForCheckedColumn(): void {
    this.searchResults.forEach((item) => {
      item.selected = this.selectAllModel;
    });
  }
  private resetValues() {
    this.searchResults.forEach((value) => {
      value.selected = true;
    });
    this.selectAllModel = true;
    this.displayedTitle = this.STATUS_OPTIONS.ALL_SELECTED;
  }

  openSearchResultList(e: Event) {
    this.popover.event = e;
    this.isListVisible = true;
  }
}
