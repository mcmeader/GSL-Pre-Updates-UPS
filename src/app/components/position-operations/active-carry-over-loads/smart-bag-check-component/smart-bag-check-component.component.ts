import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { TableComponent } from '@table-components/table/table.component';
import { CarryOverLoadsUtils } from '@utils/carry-over-loads/carry-over-loads.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type {
  SmartBagCheckDialogData,
  TableData,
} from './smart-bag-check-constants';
import {
  COLUMN_CONFIG,
  ColumnIds,
  SMART_BAG_CONSTANTS,
} from './smart-bag-check-constants';

@Component({
  selector: 'app-smart-bag-check-component',
  imports: [ModalFrameComponent, TableComponent],
  templateUrl: './smart-bag-check-component.component.html',
  styleUrl: './smart-bag-check-component.component.scss',
})
export class SmartBagCheckComponentComponent implements OnInit {
  readonly data = inject<SmartBagCheckDialogData>(MAT_DIALOG_DATA);
  private readonly carryOverLoadUtils = inject(CarryOverLoadsUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialogRef =
    inject<MatDialogRef<SmartBagCheckComponentComponent>>(MatDialogRef);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONSTANTS = SMART_BAG_CONSTANTS;

  tableData: TableData[] = [];

  readonly displayedColumn = Object.values(ColumnIds);

  ngOnInit(): void {
    this.data?.response?.forEach((bagDetail) => {
      this.tableData.push({
        bag: bagDetail.bag,
        loadName: bagDetail.loadName,
      });
    });
  }

  leftButtonClick(): void {
    this.processAutoLink(false);
  }

  onClose(): void {
    this.dialogRef.close();
  }

  processAutoLink(autoLinkAndClose: boolean): void {
    this.carryOverLoadUtils
      .closeTheLoad(
        [this.data.selectedLoad],
        this.data.carryLoadsForm?.get('closeDate')?.value,
        this.data.carryLoadsForm?.get('closeTime')?.value,
        this.data.carryLoadsForm,
        0,
        false,
        this.data?.selectedLoad?.id,
        autoLinkAndClose,
      )
      .pipe()
      .subscribe((resp) => {
        if (resp?.code === 200) {
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        }
        this.dialogRef.close(true);
      });
  }

  rightButtonClick(): void {
    this.processAutoLink(true);
  }

  get getLeftButton(): any {
    return {
      type: BUTTON_TYPES.CANCEL_BUTTON,
      text: SMART_BAG_CONSTANTS.LEFT_BUTTON,
    };
  }

  get getRightButton(): any {
    return {
      text: SMART_BAG_CONSTANTS.RIGHT_BUTTON,
      imageSrc: '',
      type: BUTTON_TYPES.TEXT_BUTTON,
      disable: false,
    };
  }
}
