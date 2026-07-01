import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClearSecurityScreeningComponent } from './clear-security-screening.component';

describe('ClearSecurityScreeningComponent', () => {
  let component: ClearSecurityScreeningComponent;
  let fixture: ComponentFixture<ClearSecurityScreeningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClearSecurityScreeningComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ClearSecurityScreeningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
