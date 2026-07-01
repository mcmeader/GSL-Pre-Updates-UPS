import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SublinkIconComponent } from './sublink-icon.component';

describe('SublinkIconComponent', () => {
  let component: SublinkIconComponent;
  let fixture: ComponentFixture<SublinkIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SublinkIconComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SublinkIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
