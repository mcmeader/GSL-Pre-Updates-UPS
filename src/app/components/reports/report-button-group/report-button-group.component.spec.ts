import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { RolePermissionsUtils } from 'src/app/core/utils/role-permissions/role-permissions.utils';
import { ReportButtonGroupComponent } from './report-button-group.component';

describe('ReportButtonGroupComponent', () => {
  let component: ReportButtonGroupComponent;
  let fixture: ComponentFixture<ReportButtonGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReportButtonGroupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: RolePermissionsUtils,
          useValue: jasmine.createSpyObj(RolePermissionsUtils, ['showReports']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportButtonGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('buttonClicked', () => {
    it('should emit buttonClick when clicked', () => {
      const buttonSpy = spyOn(component.emitButtonGroupClick, 'emit');
      component.buttonClicked({ text: '', downloadOnly: false });
      expect(buttonSpy).toHaveBeenCalledWith({ text: '', downloadOnly: false });
    });
  });
});
