import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NotesSectionComponent } from './notes-section.component';

describe('NotesSectionComponent', () => {
  let component: NotesSectionComponent;
  let fixture: ComponentFixture<NotesSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NotesSectionComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [FormBuilder],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NotesSectionComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
