import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  IonButton,
  IonCol,
  IonIcon,
  IonInput,
  IonRow,
} from '@ionic/angular/standalone';
import { InputType, SpecialCharacters } from 'src/app/core/enums';
import { SortType } from 'src/app/core/models/common/table-column.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { IMAGE_SRC } from '../../../shared-constants';

@Component({
  selector: 'app-table-search-component',
  imports: [
    IonRow,
    IonCol,
    NgClass,
    IonInput,
    IonIcon,
    IonButton,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './table-search.component.html',
  styleUrls: ['./table-search.component.scss'],
})
export class TableSearchComponent {
  //Required Fields
  @Input({ required: true }) columnName!: string;
  @Input({ required: true }) control!: FormControl;

  //Optional Inputs
  @Input() allowedSpecialChars: SpecialCharacters =
    SpecialCharacters.ALPHABET_NUMBER;
  @Input() maxLength = 6;
  @Input() inputType = InputType.text;
  @Input() autoCapitalizeCharacters = true;
  @Input() placeholder = '';
  //Align header text left, otherwise align right
  @Input() rightAlign = false;
  @Input() isSort = false;

  //Outputs
  @Output() emitSearch = new EventEmitter<KeyboardEvent>();
  @Output() sortChange = new EventEmitter<SortType>();

  showCancelButton = false;
  isAscOrder = false;

  readonly IMAGE_SRC = IMAGE_SRC;
  readonly InputType = InputType;

  constructor(private readonly commonUtils: CommonUtils) {}

  search(event: KeyboardEvent): void {
    this.emitSearch.emit(event);
  }

  preventSpecialCharacters(event: KeyboardEvent): boolean {
    return this.commonUtils.preventSpecialCharacters(
      event,
      this.allowedSpecialChars,
    );
  }

  clearText() {
    this.control.setValue('');
    this.emitSearch.emit(this.control.value);
  }

  onSortChange() {
    this.isAscOrder = !this.isAscOrder;
    this.sortChange.emit(this.isAscOrder ? 'asc' : 'desc');
  }
}
