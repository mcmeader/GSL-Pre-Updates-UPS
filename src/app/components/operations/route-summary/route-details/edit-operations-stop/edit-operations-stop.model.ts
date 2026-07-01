import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { GetLocationProfile } from 'src/app/core/models/admin';
import { TableOperationsRouteDetails } from 'src/app/core/models/operations/operations-route-details.model';

export interface EditOperationsData {
  routeDetails: TableOperationsRouteDetails[];
  country: Observable<GetLocationProfile>;
  route: string;
  planDate: Date;
  formData?: FormGroup;
  viewIndex?: number;
  scanCodeVals?: IOption[];
  hasClickedDelete: boolean;
  hasClickedAdd: boolean;
}

export interface FormData {
  data: Array<TableOperationsRouteDetails>;
}

export interface EditOperationsStopData {
  routeDetails: TableOperationsRouteDetails[];
  country: Observable<GetLocationProfile>;
  route: string;
  planDate: Date;
  formData?: FormGroup;
  viewIndex?: number;
  scanCodeVals?: IOption[];
  hasClickedDelete: boolean;
  hasClickedAdd: boolean;
}
