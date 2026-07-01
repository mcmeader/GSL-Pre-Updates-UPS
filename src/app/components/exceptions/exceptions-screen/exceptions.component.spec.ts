import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExceptionsComponent } from './exceptions.component';
import { FormStep } from './shared/common-constants.constants';
describe('ExceptionsComponent', () => {
  let component: ExceptionsComponent;
  let fixture: ComponentFixture<ExceptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExceptionsComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExceptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update form title', () => {
    component.formTitle = '';
    component.updateFormTitle('test');
    expect(component.formTitle).toBe('test');
  });

  it('should update form step', () => {
    component.formSteps = FormStep.ADDITIONAL_INFO;
    component.updateFormStep(FormStep.RTS as unknown as Event);
    expect(component.formSteps).toBe(FormStep.RTS);
  });

  it('should reload the table on submit', () => {
    component.reloadTable.next(false);
    component.submitData();
    expect(component.reloadTable.getValue()).toBe(true);
  });
});
