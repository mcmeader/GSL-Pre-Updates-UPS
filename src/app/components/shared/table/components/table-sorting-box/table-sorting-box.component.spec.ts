import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableSortingBoxComponent } from './table-sorting-box.component';

describe('TableSortingBoxComponent', () => {
  let component: TableSortingBoxComponent;
  let fixture: ComponentFixture<TableSortingBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableSortingBoxComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableSortingBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
