import { Component, inject, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { InputType } from '@enums/input-type.enum';
import {
  IonButton,
  IonCol,
  IonIcon,
  IonInput,
  IonRow,
} from '@ionic/angular/standalone';
import { SortType } from '@models/common/table-column.model';
import { CommonUtils } from '@utils/common/common.utils';
import { RequiredInputs } from './table-search.model';

@Component({
  selector: 'app-table-search-component',
  imports: [IonRow, IonCol, IonInput, IonIcon, IonButton, ReactiveFormsModule],
  templateUrl: './table-search.component.html',
  styleUrls: ['./table-search.component.scss'],
})
export class TableSearchComponent {
  private readonly commonUtils = inject(CommonUtils);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly autoCapitalizeCharacters = input<boolean>(false);
  readonly isSort = input<boolean>(false);

  readonly emitSearch = output<KeyboardEvent>();
  readonly sortChange = output<SortType>();

  readonly InputType = InputType;
  isAscOrder = false;
  showCancelButton = false;

  clearText(): void {
    this.requiredInputs().control.setValue('');
    this.emitSearch.emit(this.requiredInputs().control.value);
  }

  onSortChange(): void {
    this.isAscOrder = !this.isAscOrder;
    this.sortChange.emit(this.isAscOrder ? 'asc' : 'desc');
  }

  preventSpecialCharacters(event: KeyboardEvent): boolean {
    return this.commonUtils.preventSpecialCharacters(
      event,
      this.requiredInputs().allowedSpecialChars,
    );
  }

  search(event: KeyboardEvent): void {
    this.emitSearch.emit(event);
  }
}
