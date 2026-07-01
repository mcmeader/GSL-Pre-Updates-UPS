import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceAdminTableComponent } from './device-admin-table.component';

describe('DeviceAdminTableComponent', () => {
  let component: DeviceAdminTableComponent;
  let fixture: ComponentFixture<DeviceAdminTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeviceAdminTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DeviceAdminTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
