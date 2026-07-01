import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseScanComponent } from './warehouse-scan.component';

describe('WarehouseScanComponent', () => {
  let component: WarehouseScanComponent;
  let fixture: ComponentFixture<WarehouseScanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WarehouseScanComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseScanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
