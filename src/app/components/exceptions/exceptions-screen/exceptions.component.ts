import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { take } from 'rxjs/operators';
import { COMMON_CONSTS, FormStep } from './shared/common-constants.constants';

@Component({
  selector: 'app-exceptions',
  templateUrl: './exceptions.component.html',
  styleUrls: ['./exceptions.component.scss'],
  standalone: false,
})
export class ExceptionsComponent {
  readonly CONSTANTS = { ...COMMON_CONSTS };
  readonly formStepEnum = FormStep;
  formTitle = this.CONSTANTS.CARD_TITLE;
  formSteps: FormStep = FormStep.EXCEPTION;
  reloadTable = new BehaviorSubject<boolean>(false);

  updateFormTitle($event: string) {
    this.formTitle = $event;
  }

  updateFormStep($event: Event) {
    this.formSteps = $event as unknown as FormStep;
  }

  submitData() {
    this.reloadTable.pipe(take(1)).subscribe((value) => {
      this.reloadTable.next(!value);
    });
  }
}
