import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayOnlyIconComponent } from './display-only-icon.component';

describe('DisplayOnlyIconComponent', () => {
  let component: DisplayOnlyIconComponent;
  let fixture: ComponentFixture<DisplayOnlyIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DisplayOnlyIconComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayOnlyIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
