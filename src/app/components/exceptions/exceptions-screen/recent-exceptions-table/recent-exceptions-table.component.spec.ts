import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject, of } from 'rxjs';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonExceptionsUtils } from '../shared/common-utils/common-exceptions.utils';
import { RecentExceptionsTableComponent } from './recent-exceptions-table.component';

describe('RecentExceptionsTableComponent', () => {
  let component: RecentExceptionsTableComponent;
  let fixture: ComponentFixture<RecentExceptionsTableComponent>;
  let exceptionsSpy: jasmine.SpyObj<ExceptionsScreenService>;

  const MOCK_EXCEPTIONS_TABLE = {
    response: {
      exceptionsTable: [
        {
          trackingNumber: '1Z1801790310083304',
          shipperId: '180179',
          eventType: 'N4',
          reason: '4I',
          status: 'PD',
          resolution: '  ',
        },
        {
          trackingNumber: '1Z5947YY7731382371',
          shipperId: '5947YY',
          eventType: 'N2',
          reason: '15',
          status: '  ',
          resolution: '77',
        },
      ],
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecentExceptionsTableComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonExceptionsUtils,
          useValue: jasmine.createSpyObj(CommonExceptionsUtils, ['']),
        },
        {
          provide: ExceptionsScreenService,
          useValue: jasmine.createSpyObj(ExceptionsScreenService, [
            'getExceptionsTable',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecentExceptionsTableComponent);
    component = fixture.componentInstance;
    exceptionsSpy = TestBed.inject(
      ExceptionsScreenService,
    ) as jasmine.SpyObj<ExceptionsScreenService>;

    component.reloadTable = new BehaviorSubject<boolean>(false);
    exceptionsSpy.getExceptionsTable.and.returnValue(of(MOCK_EXCEPTIONS_TABLE));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should get table data when behaviorSubject updates', () => {
      component.ngOnInit();
      component.dataSource.data = [];
      component.reloadTable.next(true);
      expect(exceptionsSpy.getExceptionsTable).toHaveBeenCalled();
      expect(component.dataSource.data).toEqual(
        MOCK_EXCEPTIONS_TABLE.response.exceptionsTable,
      );
    });
  });
});
