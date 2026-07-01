import { FormGroup } from '@angular/forms';
import { SiteScannerInformation } from 'src/app/components/shared/table/site-scanner-information-table/site-scanner-information-table.constants';
import { TestTracking } from '../pdws/test-tracking-information.model';

export type ModalFormValue = FormGroup['value'];

export type TransferUld = { transfer: ModalFormValue };

export type NewUld = { newUld: ModalFormValue };

export type EditUld = {
  editUld: ModalFormValue;
  index: number;
  tableData: unknown;
};

export type DeleteUld = {
  delete: boolean;
  percentage: string;
  index: number;
};

export type EndScan = {
  index: number;
};

export type NewSecurityScreen = { newSecurityScreen: ModalFormValue };

export type TestPackage = { testPackage: TestTracking };

export type ScannerMaintenance = { scannerMaintenance: SiteScannerInformation };
