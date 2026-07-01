import { UserRoles } from '@enums/user-roles.enum';
import type { ReportButton } from '../reports.constants';

export interface RequiredInputs {
  sectionHeader: string;
  buttons: ReportButton[];
  hasAltSpacing: number;
  userRole: UserRoles;
  sciIndicator: number;
}
