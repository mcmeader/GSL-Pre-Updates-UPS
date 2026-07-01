import type { TableColumn } from '@common-models/table-column.model';
import type { BehaviorSubject } from 'rxjs';

export type RequiredInputs = {
  header: string;
  data: TableColumn;
  resetData: BehaviorSubject<boolean>;
  showDropdown: boolean;
};
