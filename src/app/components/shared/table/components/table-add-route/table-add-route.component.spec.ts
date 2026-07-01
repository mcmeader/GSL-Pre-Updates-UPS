import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableAddRouteComponent } from './table-add-route.component';

describe('TableAddRouteComponent', () => {
  let component: TableAddRouteComponent;
  let fixture: ComponentFixture<TableAddRouteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableAddRouteComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableAddRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
