import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tab } from 'src/app/core/models/tab.model';
import { TabComponent } from './tab/tab.component';
import { TabsComponent } from './tabs.component';

describe('TabsComponent', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TabsComponent, TabComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TabsComponent);
    component = fixture.componentInstance;
    component.tabs[0] = new TabComponent(component);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set the first tab to be active by default', () => {
      component.ngOnInit();

      expect(component.tabs[0].active).toBeTrue();
    });
  });

  describe('selectTab', () => {
    it('should select tab when clicked', () => {
      const tab: Tab = { active: false, tabTitle: 'test title' };
      component.selectTab(tab);

      expect(tab.active).toBeTrue();
    });
  });
});
