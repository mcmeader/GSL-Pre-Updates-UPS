import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { filter, map, mergeMap } from 'rxjs/operators';
import { SpecialCharacters } from 'src/app/core/enums';
import { UserAdmin } from 'src/app/core/models/admin';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { VALIDATION_MESSAGE } from '../../shared/shared-constants';
import { CONSTS } from './print-shipping-label.constants';

@Component({
  selector: 'app-print-shipping-label',
  templateUrl: './print-shipping-label.component.html',
  styleUrls: ['./print-shipping-label.component.scss'],
  standalone: false,
})
export class PrintShippingLabelComponent implements OnInit {
  destroy = inject(DestroyRef);
  private userService = inject(UserService);

  readonly CONSTANTS = CONSTS;
  readonly SpecialCharacters = SpecialCharacters;
  readonly ERROR_CONSTANTS = VALIDATION_MESSAGE;

  errorMessage!: string;
  printShippingLabelForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private commonUtils: CommonUtils,
    private exceptionService: ExceptionsService,
  ) {}

  ngOnInit() {
    this.printShippingLabelForm = this.fb.group({
      stickerId: [
        null,
        Validators.compose([Validators.required, Validators.minLength(11)]),
      ],
    });
  }

  submit() {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user): user is UserAdmin => !!user),
        mergeMap(() => {
          return this.exceptionService
            .printShippingLabel(
              this.printShippingLabelForm.get('stickerId')?.value,
            )
            .pipe(
              map((apiValue) => {
                this.commonUtils.convertBase64toPdf(
                  apiValue.response,
                  CONSTS.FILE_NAME,
                );
                this.commonUtils.updateBannerType(
                  BANNER_TYPE.DOWNLOAD_SUCCESSFUL,
                );
              }),
            );
        }),
      )
      .subscribe(() => {
        this.printShippingLabelForm.reset();
      });
  }
}
