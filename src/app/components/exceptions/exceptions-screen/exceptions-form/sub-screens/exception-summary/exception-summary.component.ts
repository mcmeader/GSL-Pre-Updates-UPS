import { SelectionModel } from '@angular/cdk/collections';
import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatTableDataSource } from '@angular/material/table';
import { concatMap, finalize, from, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { Address } from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { PrintLabel } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { COMMON_CONSTS } from '../../../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../../../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION } from '../../exceptions-form.constants';
import {
  CONSTS,
  DisplayData,
  SummaryColumnIds,
  SummaryItem,
} from './exception-summary.constants';
import { ReturnOption } from './print-label-popover/print-label-popover.constants';

@Component({
  selector: 'app-exception-summary',
  templateUrl: './exception-summary.component.html',
  styleUrls: ['./exception-summary.component.scss'],
  standalone: false,
})
export class ExceptionSummaryComponent implements OnInit {
  @Input() displayData!: DisplayData;
  @Input() labelData!: PrintLabel[];
  @Output() buttonClick = new EventEmitter();

  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS };
  readonly IMAGES = IMAGE_SRC;
  readonly ButtonAction = BUTTON_ACTION;

  dataSource = new MatTableDataSource<SummaryItem>();
  displayedColumns = Object.values(SummaryColumnIds);
  selection = new SelectionModel<SummaryItem>(true, []);
  originalAddressValue!: string[];
  shipperAddressValue!: string[];
  selectedFutureDateValue!: string | undefined;
  allSelected = false;
  openPopup = signal(true);
  readonly destroy = inject(DestroyRef);

  constructor(
    private exception: ExceptionsService,
    private commonUtils: CommonUtils,
    private exceptionsUtils: CommonExceptionsUtils,
  ) {}

  ngOnInit(): void {
    this.dataSource.data = this.displayData.tableData.map((value) => {
      let rtsServiceLevel;
      if (value.selectedRTSServiceLevel?.value !== '') {
        rtsServiceLevel =
          (value.selectedRTSServiceLevel?.value as string) || '';
      } else {
        rtsServiceLevel =
          (value.selectedOriginalServiceLevel?.value as string) || '';
      }

      //Only NON 1Z tracking numbers need the additional selectedServiceLevel field for reprint label
      return {
        trackingNumber:
          !!value.rtsTrackno && value.rtsTrackno !== ''
            ? value.rtsTrackno
            : value.originalTrackno,
        shipperId:
          !!value.rtsTracknoShipper && value.rtsTracknoShipper !== ''
            ? value.rtsTracknoShipper
            : value.originalShipper,
        selectedServiceLevel:
          value.originalTrackno.substring(0, 2) !== '1Z' ? rtsServiceLevel : '',
      };
    });
    if (this.displayData.originalAddress) {
      this.originalAddressValue = this.formatAddress(
        this.displayData.originalAddress,
      );
    }
    if (this.displayData.shipperAddress) {
      this.shipperAddressValue = this.formatAddress(
        this.displayData.shipperAddress,
      );
    }
    this.selectedFutureDateValue = this.displayData.selectedFutureDate;
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSource.data.forEach((row: SummaryItem) =>
          this.selection.select(row),
        );
  }

  clickButton(action: BUTTON_ACTION) {
    //Clear banner on going back to create a new Exception
    this.commonUtils.updateBanner(false);
    this.buttonClick.emit(action);
  }

  printLabel(returnVal: ReturnOption) {
    //Hackily close popover by "pressing escape"
    document.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Escape',
        code: 'Escape',
        keyCode: 27,
        which: 27,
        bubbles: true,
        cancelable: true,
      }),
    );
    this.exception
      .printOtherExceptionsLabel(returnVal.data)
      .pipe(take(1))
      .subscribe((val) => {
        this.commonUtils.convertBase64toPdf(val.response, returnVal.filename);
        this.commonUtils.updateBannerType(BANNER_TYPE.LABEL_PRINTED);
      });
  }

  reprintLabels() {
    this.commonUtils.updateLoadingModal(true);

    const selectedVals = this.selection.selected;

    const observables$: Observable<{ response: string }>[] = selectedVals.map(
      (val) => {
        return this.exceptionsUtils.reprintLabels(
          val.trackingNumber,
          val.selectedServiceLevel,
        );
      },
    );

    from(observables$)
      .pipe(
        concatMap((val) => val.pipe(takeUntilDestroyed(this.destroy))),
        takeUntilDestroyed(this.destroy),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      )
      .subscribe(() => {
        this.commonUtils.updateBannerType(BANNER_TYPE.LABEL_PRINTED);
      });
  }

  get formSelectionValues() {
    return this.selection.selected.length === 0;
  }

  get statusResolutionHeader() {
    if (this.displayData.status !== '') {
      return this.CONSTANTS.STATUS;
    } else if (this.displayData.resolution !== '') {
      return this.CONSTANTS.RESOLUTION;
    }
    return '';
  }

  get statusResolutionValue() {
    if (this.displayData.status !== '') {
      return this.displayData.status;
    } else if (this.displayData.resolution !== '') {
      return this.displayData.resolution;
    }
    return '';
  }

  private formatAddress(data: Address) {
    if (data?.address) {
      const name = data.address.customerName ?? '';
      const street = data.address.streetName ?? '';
      const city = data.address.polDivTwo ? data.address.polDivTwo + ',' : '';
      const state = data.address.polDivOne ? data.address.polDivOne + ',' : '';
      const town = data.address.polDivThree
        ? data.address.polDivThree + ','
        : '';
      const postalCode = data.address.postalCode ?? '';
      const country = data.address.country?.isoCode ?? '';
      return [
        `${name}`,
        `${street}`,
        `${city} ${town} ${state} ${country} ${postalCode}`,
      ];
    }
    return ['', '', ''];
  }
}
