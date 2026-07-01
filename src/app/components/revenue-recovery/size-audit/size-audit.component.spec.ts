import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SizeAuditComponent } from './size-audit.component';

describe('SizeAuditComponent', () => {
  let component: SizeAuditComponent;
  let fixture: ComponentFixture<SizeAuditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SizeAuditComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SizeAuditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
