import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { ShipperConfigTableComponent } from './shipper-config-table.component';

describe('ShipperConfigTableComponent', () => {
  let component: ShipperConfigTableComponent;
  let fixture: ComponentFixture<ShipperConfigTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipperConfigTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipperConfigTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
