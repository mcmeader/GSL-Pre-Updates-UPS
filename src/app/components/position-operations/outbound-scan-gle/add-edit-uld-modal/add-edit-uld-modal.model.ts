import type { FormGroup } from '@angular/forms';
import type { ActiveCarryOverLoads } from '@models/position-operations/carry-over-loads.model';
import type { OutboundScan } from '@models/position-operations/outbound-gle.model';
import type { FORM_STEP } from '../outbound-scan-gle.constant';

export interface ModalInputs {
  currentStep: FORM_STEP;
  isEditMode: boolean;
  index: number;
  tableData: OutboundScan[];
  formData: FormGroup['value'];
  isLoadKeyUpdate?: boolean;
  selectedLoad: ActiveCarryOverLoads;
  childLoadKey?: boolean;
  childLoadWithParent?: boolean;
  selectedParentLoad?: ActiveCarryOverLoads;
  selectedChildLoads?: ActiveCarryOverLoads[];
  isMultipleSelection?: boolean;
}
