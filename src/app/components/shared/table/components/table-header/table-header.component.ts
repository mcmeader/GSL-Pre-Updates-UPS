import { Component, input, output } from '@angular/core';
import { AdminSearchCriteria } from '@enums/admin-search-criteria.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { ActionButtonComponent } from './action-button/action-button.component';
import { ExcelIconComponent } from './excel-icon/excel-icon.component';
import { FilterIconComponent } from './filter-icon/filter-icon.component';
import { NewItemIconComponent } from './new-item-icon/new-item-icon.component';
import { RadioButtonComponent } from './radio-button/radio-button.component';
import { DISPLAY_CONSTS } from './table-header.constants';
import type {
  AddAltItemInput,
  FileInput,
  HeaderInput,
  IconInput,
  PaddingInput,
  RadioInput,
} from './table-header.model';

@Component({
  selector: 'app-table-header',
  templateUrl: './table-header.component.html',
  styleUrls: ['./table-header.component.scss'],
  imports: [
    ActionButtonComponent,
    ExcelIconComponent,
    FilterIconComponent,
    IonCol,
    IonRow,
    NewItemIconComponent,
    RadioButtonComponent,
  ],
})
export class TableHeaderComponent {
  readonly addItemInput = input<IconInput>({
    hasIcon: true,
    disabled: false,
  });
  readonly alternateAddItemInput = input<AddAltItemInput>({
    hasSingleAlternateAddItem: false,
    alternateAddItemSrc: 'assets/shipping.svg',
    alternateAddButtonText: DISPLAY_CONSTS.ADD_STOP,
  });
  readonly clearFilterInput = input<IconInput>({
    hasIcon: true,
    disabled: false,
  });
  readonly deleteInput = input<IconInput>({
    hasIcon: false,
    disabled: false,
  });
  readonly editInput = input<IconInput>({
    hasIcon: false,
    disabled: false,
  });
  readonly fileDownloadInput = input<FileInput>({
    hasInput: false,
    text: '',
  });
  readonly fileUploadInput = input<FileInput>({
    hasInput: false,
    text: '',
  });
  readonly hasExcel = input(true);
  readonly headerInput = input<HeaderInput>({
    hasHeader: false,
  });
  readonly paddingInput = input<PaddingInput>({
    hasCollapsedPadding: true,
    rightPadding: 5,
  });
  readonly radioInput = input<RadioInput>({ hasRadioButton: false });

  readonly addItemEvent = output<boolean>();
  readonly clearFilterEvent = output<void>();
  readonly deleteEvent = output<void>();
  readonly editEvent = output<void>();
  readonly exportExcelEvent = output<void>();
  readonly exportRadioButtonChange = output<AdminSearchCriteria>();
  readonly fileDownloadEvent = output<void>();
  readonly fileUploadEvent = output<void>();

  readonly DISP_CONSTANTS = DISPLAY_CONSTS;
}
