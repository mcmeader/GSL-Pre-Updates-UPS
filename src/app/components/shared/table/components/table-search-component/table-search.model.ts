import { FormControl } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { Items } from '@models/common/items.model';

export type StatusChange = {
  column: string;
  item: Items;
};

export type RequiredInputs = {
  columnName: string;
  control: FormControl;
  rightAlign: boolean;
  placeholder: string;
  max: number;
  allowedSpecialChars: SpecialCharacters;
};
