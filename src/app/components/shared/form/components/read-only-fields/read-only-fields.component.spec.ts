import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadOnlyFieldsComponent } from './read-only-fields.component';

describe('ReadOnlyFieldsComponent', () => {
  let component: ReadOnlyFieldsComponent;
  let fixture: ComponentFixture<ReadOnlyFieldsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReadOnlyFieldsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadOnlyFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
