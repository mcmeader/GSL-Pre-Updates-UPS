import {
  Component,
  inject,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { IonRow } from '@ionic/angular/standalone';
import { TestPackage } from 'src/app/core/models/pdws/test-package-monitor.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { NoResultsFoundComponent } from '../../form/components/no-results-found/no-results-found.component';
import { NO_RESULTS } from '../../shared-constants';
import {
  ConfiguredTableColumnIds,
  ConfiguredTableColumnText,
} from './configured-test-packages-table.constants';

@Component({
  selector: 'app-configured-test-packages-table',
  imports: [IonRow, NoResultsFoundComponent, MatTableModule],
  templateUrl: './configured-test-packages-table.component.html',
  styleUrl: './configured-test-packages-table.component.scss',
})
export class ConfiguredTestPackagesTableComponent implements OnChanges {
  @Input()
  testPackageList!: TestPackage[];

  readonly commonUtils = inject(CommonUtils);

  readonly NO_RESULTS = NO_RESULTS;
  readonly COLUMNTEXT = { ...ConfiguredTableColumnText };

  readonly displayedColumns = Object.values(ConfiguredTableColumnIds);
  dataSource = new MatTableDataSource<TestPackage>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['testPackageList'] && this.testPackageList) {
      this.dataSource.data = this.testPackageList;
    }
  }
}
