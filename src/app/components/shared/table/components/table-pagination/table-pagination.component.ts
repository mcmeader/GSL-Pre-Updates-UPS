import type { AfterViewInit } from '@angular/core';
import { Component, input, viewChild } from '@angular/core';
import type { MatPaginator } from '@angular/material/paginator';
import {
  MatPaginatorIntl,
  MatPaginatorModule,
} from '@angular/material/paginator';
import type { MatTableDataSource } from '@angular/material/table';
import { PaginatorIntlUtil } from './paginator-intl/paginator-intl.util';
import { PAGE_SIZE_OPTIONS } from './table-pagination.constants';

@Component({
  selector: 'app-table-pagination',
  templateUrl: './table-pagination.component.html',
  styleUrl: './table-pagination.component.scss',
  imports: [MatPaginatorModule],
  providers: [{ provide: MatPaginatorIntl, useClass: PaginatorIntlUtil }],
})
export class TablePaginationComponent implements AfterViewInit {
  readonly datasource = input.required<MatTableDataSource<any, MatPaginator>>();

  readonly paginator = viewChild.required<MatPaginator>('paginator');

  readonly pageSizeOptions = PAGE_SIZE_OPTIONS;

  readonly pageIndex = 0;
  readonly pageSize = 50;
  readonly window = window;

  ngAfterViewInit(): void {
    this.datasource().paginator = this.paginator();
  }
}
