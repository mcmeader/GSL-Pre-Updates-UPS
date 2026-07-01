import type { Items } from '@common-models/items.model';
import type { BehaviorSubject } from 'rxjs';

export interface RequiredInputs {
  columnText: string;
  searchResults: Items[];
  resetData: BehaviorSubject<boolean>;
  textInputWidth: number;
}
