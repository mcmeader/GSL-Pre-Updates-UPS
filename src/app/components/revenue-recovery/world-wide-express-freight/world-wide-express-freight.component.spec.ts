import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorldWideExpressFreightComponent } from './world-wide-express-freight.component';

describe('WorldWideExpressFreightComponent', () => {
  let component: WorldWideExpressFreightComponent;
  let fixture: ComponentFixture<WorldWideExpressFreightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WorldWideExpressFreightComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WorldWideExpressFreightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
