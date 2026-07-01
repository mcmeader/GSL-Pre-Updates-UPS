import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { filter, map, take } from 'rxjs';
import { OperationTypes } from 'src/app/core/enums/operation-types.enum';
import { Operations } from 'src/app/core/models/admin/operations.model';
import { ManualLoad } from 'src/app/core/models/arrive-depart/arrive.model';
import { DepartManualLoadRequest } from 'src/app/core/models/arrive-depart/depart.model';
import { DepartService } from 'src/app/core/services/operations/depart/depart.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from 'src/app/core/services/admin/user/user.service';

@Component({
  selector: 'app-depart',
  templateUrl: './depart.component.html',
  styleUrls: ['./depart.component.scss'],
  standalone: false,
})
export class DepartComponent implements OnInit {
  readonly OPERATION_TYPES = OperationTypes;

  dataSource = new MatTableDataSource<Operations>();
  private readonly _departService = inject(DepartService);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly userService = inject(UserService);

  private destroy = inject(DestroyRef);

  /**
   *OnInit life cycle hook
   * @memberof DepartComponent
   */
  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.getDepartLoads();
        }),
      )
      .subscribe();
  }

  /**
   *Get depart loads
   * @memberof DepartComponent
   */
  getDepartLoads() {
    this._departService
      .getDepartLoads()
      .pipe(
        take(1),
        map((response) => {
          const departLoads = response?.response.departLoads || [];
          if (departLoads.length) {
            const updatedData = departLoads.map((load) => {
              return {
                ...load,
                ULDNumber: load.uldNumber ?? '',
                ULDType: load.uldType ?? '',
                loadCreateDate: load.loadCreateDate
                  ? this._commonUtils.getDateStringFromFormattedDate(
                      load.loadCreateDate,
                    )
                  : '',
                date: load.departDate
                  ? this._commonUtils.getDateStringFromFormattedDate(
                      load.departDate,
                    )
                  : '',
              };
            });
            return (this.dataSource.data = updatedData);
          }
          return this._commonUtils.updateBannerType(
            BANNER_TYPE.NO_DATA_AVAILABLE,
          );
        }),
      )
      .subscribe();
  }

  /**
   *add depart manual loads
   * @memberof DepartComponent
   */
  addDepartManualLoad(newKeyEntryForm: ManualLoad) {
    const departTime = newKeyEntryForm.time ?? '';
    const request: DepartManualLoadRequest = {
      ...newKeyEntryForm,
      departTime,
    };
    this._departService
      .departManualLoads(request)
      .pipe(
        take(1),
        filter((result) => !!result && result.code === 200),
        map(() => {
          this._commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          this.getDepartLoads();
        }),
      )
      .subscribe();
  }
}
