import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatTableDataSource } from '@angular/material/table';
import { OperationTypes } from '@enums/operation-types.enum';
import type { Operations } from '@models/admin/operations.model';
import type {
  ArriveLoad,
  CreateArriveLoadRequest,
  ManualLoad,
} from '@models/arrive-depart/arrive.model';
import { UserService } from '@services/admin/user/user.service';
import { ArriveService } from '@services/operations/arrive/arrive.service';
import { CommonUtils } from '@utils/common/common.utils';
import { filter, map, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { OperationsComponent } from '../operations.component';

@Component({
  selector: 'app-arrive',
  templateUrl: './arrive.component.html',
  styleUrls: ['./arrive.component.scss'],
  imports: [OperationsComponent],
})
export class ArriveComponent implements OnInit {
  private readonly _arriveService = inject(ArriveService);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);

  readonly OPERATION_TYPES = OperationTypes;

  dataSource = new MatTableDataSource<Operations>([]);

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.getArriveLoads();
        }),
      )
      .subscribe();
  }

  addArriveLoad(newKeyEntryForm: ManualLoad): void {
    const arrivalTime = newKeyEntryForm.time ?? '';
    const request: CreateArriveLoadRequest = {
      ...newKeyEntryForm,
      arrivalTime,
    };
    this._arriveService
      .arriveManualLoads(request)
      .pipe(
        take(1),
        filter((result) => !!result && !!result.code),
        map((response) => {
          if (response.code === 200) {
            this._commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
            this.getArriveLoads();
          }
        }),
      )
      .subscribe();
  }

  arriveLoad(arriveLoad: ArriveLoad): void {
    const request: ArriveLoad = {
      ...arriveLoad,
      loadCreateDate: formatDate(
        arriveLoad.loadCreateDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      uldNumber: arriveLoad.ULDNumber || '',
      uldType: arriveLoad.ULDType || '',
      arriveDate: arriveLoad.date || '',
      arrivalTime: arriveLoad.arrivalTime,
    };
    this._arriveService
      .arriveLoads(request)
      .pipe(
        take(1),
        filter((result) => !!result && result.code === 200),
        map(() => {
          this._commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          this.getArriveLoads();
        }),
      )
      .subscribe();
  }

  getArriveLoads(): any {
    this._arriveService
      .getArriveLoads()
      .pipe(take(1))
      .subscribe((response) => {
        const arriveLoads = response?.response.arriveLoads || [];
        if (arriveLoads.length) {
          const updatedData = arriveLoads.map((load) => {
            return {
              ...load,
              ULDNumber: load.uldNumber ?? '',
              ULDType: load.uldType ?? '',
              loadCreateDate: load.loadCreateDate
                ? this._commonUtils.getDateStringFromFormattedDate(
                    load.loadCreateDate,
                  )
                : '',
              date: load.arriveDate
                ? this._commonUtils.getDateStringFromFormattedDate(
                    load.arriveDate,
                  )
                : '',
            };
          });
          this.dataSource.data = updatedData;
        }
      });
  }
}
