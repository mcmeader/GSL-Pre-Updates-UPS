import { Component } from '@angular/core';
import { SharedModule } from '../../../components/shared/shared.module';

@Component({
  selector: 'app-shipper-config',
  imports: [SharedModule],
  templateUrl: './shipper-config.component.html',
  styleUrl: './shipper-config.component.scss',
})
export class ShipperConfigComponent {}
