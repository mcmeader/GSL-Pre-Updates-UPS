import { formatDate } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { filter, map, take } from 'rxjs';
import { OperationTypes } from 'src/app/core/enums/operation-types.enum';
import { Operations } from 'src/app/core/models/admin/operations.model';
import {
  ArriveLoad,
  CreateArriveLoadRequest,
  ManualLoad,
} from 'src/app/core/models/arrive-depart/arrive.model';
import { ArriveService } from 'src/app/core/services/operations/arrive/arrive.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from 'src/app/core/services/admin/user/user.service';

@Component({
  selector: 'app-arrive',
  templateUrl: './arrive.component.html',
  styleUrls: ['./arrive.component.scss'],
  standalone: false,
})
export class ArriveComponent implements OnInit {
  readonly OPERATION_TYPES = OperationTypes;

  dataSource = new MatTableDataSource<Operations>([]);
  private readonly _arriveService = inject(ArriveService);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly userService = inject(UserService);

  private destroy = inject(DestroyRef);

  /**
   *OnInit life cycle hook
   * @memberof ArriveComponent
   */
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

  /**
   *Get arrive loads
   * @memberof ArriveComponent
   */
  getArriveLoads() {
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

  /**
   *add Arrive Load
   * @memberof ArriveComponent
   */
  addArriveLoad(newKeyEntryForm: ManualLoad) {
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

  /**
   *arrive load
   * @memberof ArriveComponent
   */
  arriveLoad(arriveLoad: ArriveLoad) {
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
}
