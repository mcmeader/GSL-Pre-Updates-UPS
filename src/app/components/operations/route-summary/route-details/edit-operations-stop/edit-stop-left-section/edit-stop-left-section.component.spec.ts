import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TableOperationsRouteDetails } from 'src/app/core/models/operations/operations-route-details.model';
import { EditStopLeftSectionComponent } from './edit-stop-left-section.component';

describe('EditStopLeftSectionComponent', () => {
  let component: EditStopLeftSectionComponent;
  let fixture: ComponentFixture<EditStopLeftSectionComponent>;
  let mockData: TableOperationsRouteDetails[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditStopLeftSectionComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    mockData = [
      {
        index: 1,
        displayStop: true,
        id: 1,
      } as TableOperationsRouteDetails,
    ];
    fixture = TestBed.createComponent(EditStopLeftSectionComponent);
    component = fixture.componentInstance;

    component.data = mockData;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
