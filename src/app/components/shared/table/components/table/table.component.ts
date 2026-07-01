import { NgTemplateOutlet, UpperCasePipe } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject, input, viewChild } from '@angular/core';
import {
  MatTable,
  MatTableDataSource,
  MatTableModule,
} from '@angular/material/table';
import { IonRow } from '@ionic/angular/standalone';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import { NoResultsFoundComponent } from '../../../no-results-found/no-results-found.component';
import type {
  ColumnFieldInputs,
  CustomInputs,
  GroupInputs,
  RequiredInputs,
} from './table.model';

@Component({
  selector: 'app-table',
  imports: [
    IonRow,
    MatTableModule,
    NgTemplateOutlet,
    NoResultsFoundComponent,
    UpperCasePipe,
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnInit {
  private readonly _tableFilterUtils = inject(TableFilterUtilsService);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly columnFieldInputs = input<ColumnFieldInputs>({
    dateColumnField: '',
    dropdownColumnFields: [],
  });
  readonly customInputs = input<CustomInputs>();
  readonly groupInputs = input<GroupInputs>({
    groupDataRows: undefined,
    groupFieldName: '',
  });

  readonly table = viewChild.required(MatTable);

  readonly dataSource = new MatTableDataSource<unknown>([]);

  ngOnInit(): void {
    this.dataSource.data = this.requiredInputs().data;
    this.dataSource.filterPredicate = this._tableFilterUtils.createCustomFilter(
      this.columnFieldInputs().dateColumnField,
      '',
      this.columnFieldInputs().dropdownColumnFields,
    );
  }

  getGroupClass(path: string | undefined, idx: number): string {
    if (!path) {
      return '';
    }
    // Calculate the group index using Array.reduce
    const groupIndex = Array.from({ length: idx }).reduce(
      (count: number, _, i) => count + (this.getRowSpan(path, i) > 0 ? 1 : 0),
      0,
    );
    // Apply 'odd-row' or 'even-row' class based on the group index
    return groupIndex % 2 === 0 ? 'even-row' : 'odd-row';
  }

  getRowSpan(path: string, idx: number): number {
    return (
      this.groupInputs().groupDataRows?.[
        path as keyof Record<string, number>
      ]?.[idx] ?? 0
    );
  }
}
