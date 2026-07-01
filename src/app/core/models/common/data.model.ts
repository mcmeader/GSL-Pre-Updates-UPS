import type { FormGroup } from '@angular/forms';
import type { TestTracking } from '../pdws/test-tracking-information.model';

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

export type SiteScannerInformation = {
  scannerId: number;
  sorterId: number;
  scannerDescription: string;
};

export type ScannerMaintenance = { scannerMaintenance: SiteScannerInformation };
