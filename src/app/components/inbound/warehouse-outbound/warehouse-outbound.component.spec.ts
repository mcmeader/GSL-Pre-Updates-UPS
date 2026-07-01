import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseOutboundComponent } from './warehouse-outbound.component';

describe('WarehouseOutboundComponent', () => {
  let component: WarehouseOutboundComponent;
  let fixture: ComponentFixture<WarehouseOutboundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WarehouseOutboundComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseOutboundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
