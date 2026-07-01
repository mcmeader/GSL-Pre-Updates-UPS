import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipperConfigComponent } from './shipper-config.component';

describe('ShipperConfigComponent', () => {
  let component: ShipperConfigComponent;
  let fixture: ComponentFixture<ShipperConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipperConfigComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipperConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
