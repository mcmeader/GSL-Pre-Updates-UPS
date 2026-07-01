import {
  NgClass,
  NgStyle,
  NgTemplateOutlet,
  UpperCasePipe,
} from '@angular/common';
import {
  Component,
  inject,
  input,
  OnInit,
  output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {
  MatTable,
  MatTableDataSource,
  MatTableModule,
} from '@angular/material/table';
import { IonRow } from '@ionic/angular/standalone';
import { TableFilterUtilsService } from 'src/app/core/utils/table-filter/table-filter-utils.service';
import { NoResultsFoundComponent } from '../../../form/components/no-results-found/no-results-found.component';
import { ColumnConfig } from './types';

@Component({
  selector: 'app-table',
  imports: [
    MatTableModule,
    IonRow,
    NoResultsFoundComponent,
    NgTemplateOutlet,
    UpperCasePipe,
    NgClass,
    NgStyle,
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnInit {
  @ViewChild(MatTable, { static: false }) table!: MatTable<unknown>; // Access MatTable
  private readonly _tableFilterUtils = inject(TableFilterUtilsService);
  dataSource = new MatTableDataSource<unknown>([]);

  readonly maxHeight = input<number>();
  readonly data = input.required<unknown[]>();
  readonly columns = input.required<ColumnConfig[]>();
  readonly displayedColumns = input.required<string[]>();
  readonly customColumn = input<TemplateRef<unknown>>();
  readonly customHeader = input<TemplateRef<unknown>>();
  readonly isFormTable = input<boolean>();
  readonly dateColumnField = input<string>('');
  readonly dropdownColumnFields = input<string[]>([]);
  readonly groupDataRows = input<Record<string, number[]>>();
  readonly groupFieldName = input<string>();

  readonly sortClick = output<Event>();

  ngOnInit(): void {
    this.dataSource.data = this.data();
    this.dataSource.filterPredicate = this._tableFilterUtils.createCustomFilter(
      this.dateColumnField(),
      '',
      this.dropdownColumnFields(),
    );
  }

  getRowSpan(path: string, idx: number) {
    return this.groupDataRows()?.[path as keyof Record<string, number>][
      idx
    ] as unknown as number;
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
}
