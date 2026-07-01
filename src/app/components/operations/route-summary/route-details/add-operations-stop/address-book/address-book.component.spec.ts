import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AddressBook } from 'src/app/core/models/operations/address-book.model';
import { AddressBookService } from 'src/app/core/services/operations/address-book/address-book.service';
import { AddressBookComponent } from './address-book.component';

describe('AddressBookComponent', () => {
  let component: AddressBookComponent;
  let fixture: ComponentFixture<AddressBookComponent>;
  let addressBookServiceSpy: jasmine.SpyObj<AddressBookService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddressBookComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: AddressBookService,
          useValue: jasmine.createSpyObj(AddressBookService, [
            'getAddressBook',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressBookComponent);
    component = fixture.componentInstance;
    addressBookServiceSpy = TestBed.inject(
      AddressBookService,
    ) as jasmine.SpyObj<AddressBookService>;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call addressBookService.getAddressBook and set addressBookData', () => {
    const mockResponse: AddressBook[] = [
      {
        consigneeName: 'John',
        address: '123 Test St',
        city: 'Toronto',
      } as unknown as AddressBook,
    ];

    addressBookServiceSpy.getAddressBook.and.returnValue(
      of({ response: mockResponse } as any),
    );

    component.selectedConsignee = 'John';
    component.selectedAddress = '123 Test St';
    component.selectedCity = 'Toronto';
    component.selectedRoute = 'RT01';

    component.fetchAddressBook();

    expect(addressBookServiceSpy.getAddressBook).toHaveBeenCalledWith(
      'John',
      '123 Test St',
      'Toronto',
      'RT01',
    );
    expect(component.addressBookData).toEqual(mockResponse);
  });

  it('should emit addressSelected when onRowClick is called', () => {
    const mockEntry = {
      consigneeName: 'Jane Doe',
      address: '456 Street',
      city: 'Vancouver',
    } as unknown as AddressBook;

    spyOn(component.addressSelected, 'emit');
    component.onRowClick(mockEntry);
    expect(component.addressSelected.emit).toHaveBeenCalledWith(mockEntry);
  });
});
