import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  inject,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthenticationService } from '@auth/authentication.service';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
} from '@ionic/angular/standalone';
import { LoginErrorBannerComponent } from './login-error-banner/login-error-banner.component';
import { CONSTS } from './login.constants';

@Component({
  selector: 'app-login',
  imports: [
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    LoginErrorBannerComponent,
    NgTemplateOutlet,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  route = inject(ActivatedRoute);
  private authService = inject(AuthenticationService);

  currentUserTemplate = viewChild('currentUser', { read: TemplateRef });
  newUserTemplate = viewChild('newUser', { read: TemplateRef });

  readonly CONSTS = CONSTS;

  bottomSection = computed(() =>
    this.hasLoginError ? this.currentUserTemplate() : this.newUserTemplate(),
  );
  topSection = computed(() =>
    this.hasLoginError ? this.newUserTemplate() : this.currentUserTemplate(),
  );

  continue(): void {
    this.authService.loginInteractively();
  }

  get currentUserText(): any {
    return this.hasLoginError
      ? CONSTS.CURRENT_USER.BODY_2
      : CONSTS.CURRENT_USER.BODY;
  }

  get hasLoginError(): any {
    return this.route.snapshot.queryParamMap.get('userId');
  }
}
