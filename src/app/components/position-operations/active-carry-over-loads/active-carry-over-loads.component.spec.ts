import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveCarryOverLoadsComponent } from './active-carry-over-loads.component';

describe('ActiveCarryOverLoadsComponent', () => {
  let component: ActiveCarryOverLoadsComponent;
  let fixture: ComponentFixture<ActiveCarryOverLoadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActiveCarryOverLoadsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActiveCarryOverLoadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
