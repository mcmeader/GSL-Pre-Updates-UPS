import { FormControl } from '@angular/forms';
import { Items } from './items.model';

export interface TableColumn {
  itemId: string;
  ids: Items[];
  formControl: FormControl;
  checkAllIds?: boolean;
}

export type SortType = 'asc' | 'desc';
