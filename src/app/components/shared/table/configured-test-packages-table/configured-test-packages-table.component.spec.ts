import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialog } from '@angular/material/dialog';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ConfiguredTestPackagesTableComponent } from './configured-test-packages-table.component';

describe('ConfiguredTestPackagesTableComponent', () => {
  let component: ConfiguredTestPackagesTableComponent;
  let fixture: ComponentFixture<ConfiguredTestPackagesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguredTestPackagesTableComponent],
      providers: [
        {
          provides: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'clearAllFilters',
            'exportExcel',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfiguredTestPackagesTableComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
