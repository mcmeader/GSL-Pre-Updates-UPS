import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportButtonGroupComponent } from './report-button-group.component';

describe('ReportButtonGroupComponent', () => {
  let component: ReportButtonGroupComponent;
  let fixture: ComponentFixture<ReportButtonGroupComponent>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [ReportButtonGroupComponent],
      providers: [
        {
          provide: RolePermissionsUtils,
          useValue: jasmine.createSpyObj(RolePermissionsUtils, ['showReports']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportButtonGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('buttonClicked', () => {
    it('should emit buttonClick when clicked', () => {
      const buttonSpy = vi.spyOn(component.emitButtonGroupClick, 'emit');
      component.buttonClicked({ text: '', downloadOnly: false });
      expect(buttonSpy).toHaveBeenCalledWith({ text: '', downloadOnly: false });
    });
  });
});
