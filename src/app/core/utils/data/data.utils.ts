import { Injectable } from '@angular/core';
import {
  DeleteUld,
  EditUld,
  EndScan,
  NewSecurityScreen,
  NewUld,
  TransferUld,
} from '@common-models/data.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataUtils {
  transferUld$ = new BehaviorSubject<TransferUld | null>(null);
  newUld$ = new BehaviorSubject<NewUld | null>(null);
  editUld$ = new BehaviorSubject<EditUld | null>(null);
  deleteUld$ = new BehaviorSubject<DeleteUld | null>(null);
  endOutboundScan$ = new BehaviorSubject<EndScan | null>(null);
  newSecurityScreen$ = new BehaviorSubject<NewSecurityScreen | null>(null);
}
