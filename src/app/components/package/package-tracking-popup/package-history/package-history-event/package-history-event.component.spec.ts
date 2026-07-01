import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageHistoryEventComponent } from './package-history-event.component';

describe('PackageHistoryEventComponent', () => {
  let component: PackageHistoryEventComponent;
  let fixture: ComponentFixture<PackageHistoryEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackageHistoryEventComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageHistoryEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
