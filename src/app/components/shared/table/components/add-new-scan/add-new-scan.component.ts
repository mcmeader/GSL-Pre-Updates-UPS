import {
  Component,
  DestroyRef,
  inject,
  input,
  OnInit,
  output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import {
  IonButton,
  IonCol,
  IonIcon,
  IonItem,
  IonRow,
  IonTextarea,
} from '@ionic/angular/standalone';
import { UserService } from '@services/admin/user/user.service';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { IOption } from '@shared/form/form-select/form-select.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { FileUploadComponent } from '@shared/modal/file-upload/file-upload.component';
import {
  FileReturn,
  ParsedFileData,
} from '@shared/modal/file-upload/file-upload.constants';
import { isAnyInvalidTrackingNumber } from '@shared/validators';
import { CommonUtils } from '@utils/common/common.utils';
import { filter, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CONSTS } from './add-new-scan.constants';
import { RequiredInputs } from './add-new-scan.model';
import { FileUploadButtonComponent } from './file-upload-button/file-upload-button.component';

@Component({
  selector: 'app-add-new-scan',
  templateUrl: './add-new-scan.component.html',
  imports: [
    FileUploadButtonComponent,
    FormDatePickerComponent,
    FormSelectComponent,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonIcon,
    IonItem,
    IonRow,
    IonTextarea,
    ReactiveFormsModule,
  ],
  styleUrls: ['./add-new-scan.component.scss'],
})
export class AddNewScanComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly sortCodeService = inject(SortCodeService);
  private readonly userService = inject(UserService);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly hasButton = input(true);
  readonly hasFileUpload = input(true);
  readonly hasFileUploadButton = input(false);
  readonly hasSingleTrackingNumber = input(false);
  readonly isPTN = input(false);

  readonly emitFileUpload = output<FileReturn>();
  readonly emitSubmit = output<FileReturn>();

  readonly CONSTS = CONSTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  readonly Validators = Validators;
  isFormSubmitted!: boolean;
  isInvalidTrackingNumber!: boolean;
  maxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  minSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  optionsList: IOption[] = [];

  ngOnInit(): void {
    this.subscribes();
    this.getCurrentUser();
  }

  subscribes() {
    this.requiredInputs()
      .form.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (
          this.requiredInputs().hasLocationControl &&
          this.requiredInputs().form.get('trackingNumbers')?.valid &&
          this.requiredInputs().form.get('trackingNumbers')?.value?.length >
            0 &&
          this.requiredInputs().form.get('trackingNumbers')?.dirty
        ) {
          this.requiredInputs()
            .form.get('location')
            ?.addValidators(Validators.required);
        }

        if (
          this.requiredInputs().hasLocationControl &&
          this.requiredInputs().form.get('trackingNumbers')?.value?.length ===
            0 &&
          this.requiredInputs().form.get('trackingNumbers')?.dirty
        ) {
          this.requiredInputs()
            .form.get('location')
            ?.removeValidators(Validators.required);
        }

        if (
          this.requiredInputs().hasLocationControl &&
          this.requiredInputs().form.get('location')?.valid &&
          this.requiredInputs().form.get('location')?.value?.length > 0 &&
          this.requiredInputs().form.get('location')?.dirty
        ) {
          this.requiredInputs()
            .form.get('trackingNumbers')
            ?.addValidators(Validators.required);
        }

        if (
          this.requiredInputs().hasLocationControl &&
          this.requiredInputs().form.get('location')?.value?.length === 0 &&
          this.requiredInputs().form.get('location')?.dirty
        ) {
          this.requiredInputs()
            .form.get('trackingNumbers')
            ?.removeValidators(Validators.required);
        }
      });
  }

  getCurrentUser() {
    this.userService
      .getCurrentUser$()
      .pipe(
        filter((user) => !!user),
        takeUntilDestroyed(this.destroy),
        map((_user) => {
          this.getSortCodes();
        }),
      )
      .subscribe();
  }

  private getSortCodes() {
    this.optionsList = [];
    return this.sortCodeService
      .getSortCodes()
      .pipe(
        map((sortCodeResponse) => {
          const sortCodes = sortCodeResponse?.response?.sortCodes || [];
          if (sortCodes.length) {
            this.optionsList = [...sortCodes].map((sortCode) => {
              const option = {
                label: sortCode.sorttype,
                value: sortCode.sorttype,
              };
              return option;
            });
            this.requiredInputs()
              .form.get('sortCode')
              ?.setValue(this.optionsList?.[0]?.value);
            return;
          }

          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
      )
      .subscribe();
  }

  fileUpload() {
    this.dialog
      .open(FileUploadComponent, {
        data: {
          trackingNumber: true,
          fileType: this.requiredInputs().fileType,
        },
        disableClose: true,
      })
      .afterClosed()
      .pipe(take(1))
      .subscribe((fileContents: FileReturn) => {
        if (fileContents) {
          this.emitFileUpload.emit(fileContents);
        }
      });
  }

  resetValidationFlag() {
    this.isFormSubmitted = false;
    this.isInvalidTrackingNumber = false;
  }

  clickSubmit() {
    const trackingNumberData = this.requiredInputs()
      .form?.value?.trackingNumbers.toString()
      .trim();
    //Make sure location is correctly uppercased
    if (this.requiredInputs().hasLocationControl) {
      this.requiredInputs()
        .form.get('location')
        ?.setValue(
          this.requiredInputs().form.get('location')?.value.toUpperCase(),
        );
    }
    // Check for any invalid tracking numbers
    if (!this.isPTN) {
      this.isInvalidTrackingNumber =
        isAnyInvalidTrackingNumber(trackingNumberData);
    }
    const returnVal: FileReturn = {
      fileName: '',
      fileSize: 0,
      returnData: this.mapTrackingNumbers(trackingNumberData.split(',')),
    };
    this.emitSubmit.emit(returnVal);
    if (this.requiredInputs().form.valid) {
      this.requiredInputs().form.get('trackingNumbers')?.reset();
    }
  }

  mapTrackingNumbers(trackingNumberData: string[]): ParsedFileData[][] {
    this.isFormSubmitted = true;
    // Map tracking numbers to the required format
    return [
      trackingNumberData.map((trackingNumber: string) => ({
        trackingNumber: trackingNumber.toUpperCase(),
      })),
    ];
  }

  changeToUpperCase() {
    const trackingNumberControl =
      this.requiredInputs().form.get('trackingNumbers');
    trackingNumberControl?.setValue(
      trackingNumberControl?.value?.toUpperCase(),
    );
  }
}
