import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { EntryErrorsComponent } from './entry-errors.component';

describe('EntryErrorsComponent', () => {
  let component: EntryErrorsComponent;
  let fixture: ComponentFixture<EntryErrorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EntryErrorsComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntryErrorsComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({ test: new FormControl('') });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
