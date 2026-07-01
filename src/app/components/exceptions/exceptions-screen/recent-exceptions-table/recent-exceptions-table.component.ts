import { Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatTableDataSource } from '@angular/material/table';
import { BehaviorSubject } from 'rxjs';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { UserAdmin } from 'src/app/core/models/admin';
import { ExceptionTable } from 'src/app/core/models/exceptions/exceptions-page/exceptions-table.model';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { COMMON_CONSTS } from '../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../shared/common-utils/common-exceptions.utils';
import {
  CONSTS,
  ColumnIds,
  ColumnText,
} from './recent-exceptions-table.constants';

@Component({
  selector: 'app-recent-exceptions-table',
  templateUrl: './recent-exceptions-table.component.html',
  styleUrls: ['./recent-exceptions-table.component.scss'],
  standalone: false,
})
export class RecentExceptionsTableComponent implements OnInit {
  @Input() reloadTable!: BehaviorSubject<boolean>;

  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS };
  readonly COLUMNTEXT = ColumnText;

  readonly IMAGES = IMAGE_SRC;

  dataSource = new MatTableDataSource<ExceptionTable>();
  destroy = inject(DestroyRef);

  currentUser!: UserAdmin;
  displayedColumns = Object.values(ColumnIds);

  constructor(
    public commonUtil: CommonExceptionsUtils,
    private exceptionsService: ExceptionsScreenService,
  ) {}

  ngOnInit(): void {
    this.reloadTable.pipe(takeUntilDestroyed(this.destroy)).subscribe(() => {
      this.fetchTableData();
    });
  }

  private fetchTableData() {
    this.exceptionsService
      .getExceptionsTable()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((value) => {
        this.dataSource.data = value.response.exceptionsTable;
      });
  }
}
