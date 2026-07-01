import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopSectionComponent } from './top-section.component';
import { FormGroup, FormControl } from '@angular/forms';

describe('TopSectionComponent', () => {
  let component: TopSectionComponent;
  let fixture: ComponentFixture<TopSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TopSectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TopSectionComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      test: new FormControl(),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
