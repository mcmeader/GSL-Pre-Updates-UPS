import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { CONSTS } from './login-error-banner.constants';

@Component({
  selector: 'app-login-error-banner',
  imports: [IonRow, IonCol],
  templateUrl: './login-error-banner.component.html',
  styleUrl: './login-error-banner.component.scss',
})
export class LoginErrorBannerComponent {
  route = inject(ActivatedRoute);

  readonly CONSTS = CONSTS;
}
