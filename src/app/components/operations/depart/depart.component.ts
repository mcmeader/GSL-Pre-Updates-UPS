import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatTableDataSource } from '@angular/material/table';
import { OperationTypes } from '@enums/operation-types.enum';
import type { Operations } from '@models/admin/operations.model';
import type { ManualLoad } from '@models/arrive-depart/arrive.model';
import type { DepartManualLoadRequest } from '@models/arrive-depart/depart.model';
import { UserService } from '@services/admin/user/user.service';
import { DepartService } from '@services/operations/depart/depart.service';
import { CommonUtils } from '@utils/common/common.utils';
import { filter, map, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { OperationsComponent } from '../operations.component';

@Component({
  selector: 'app-depart',
  templateUrl: './depart.component.html',
  styleUrls: ['./depart.component.scss'],
  imports: [OperationsComponent],
})
export class DepartComponent implements OnInit {
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _departService = inject(DepartService);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);

  readonly OPERATION_TYPES = OperationTypes;

  dataSource = new MatTableDataSource<Operations>();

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

  addDepartManualLoad(newKeyEntryForm: ManualLoad): void {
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

  getDepartLoads(): void {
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
}
