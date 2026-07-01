// import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
// import {
//   ComponentFixture,
//   TestBed,
//   fakeAsync,
//   tick,
// } from '@angular/core/testing';
// import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
// import { InputChangeEventDetail } from '@ionic/angular';
// import { TEST_ASSIGNED_ROUTE_DATA } from '../../../modal/edit-access-point/edit-access-point.component.spec';
// import { EditRoutesData } from '../../../modal/edit-access-point/edit-access-point.constants';
// import { TwoColumnFormComponent } from './column-form.component';
// describe('TwoColumnFormComponent', () => {
//   let component: TwoColumnFormComponent;
//   let fixture: ComponentFixture<TwoColumnFormComponent>;
//   let testRouteData = [...TEST_ASSIGNED_ROUTE_DATA];
//   const expectedInitFormValues = {
//     [TEST_ASSIGNED_ROUTE_DATA[0].data.name]: false,
//     [TEST_ASSIGNED_ROUTE_DATA[1].data.name]: false,
//     [TEST_ASSIGNED_ROUTE_DATA[2].data.name]: false,
//     search: '',
//     selectAll: false,
//   };
//   function initializeForm() {
//     component.data = testRouteData;
//     let formControls = {};
//     component.dataModel.forEach((item) => {
//       component.accessForm.removeControl(item.data.name);
//     });
//     component.data.forEach((item: EditRoutesData) => {
//       formControls = {
//         ...formControls,
//         [item.data.name]: new FormControl(false),
//       };
//     });
//     formControls = {
//       ...formControls,
//       search: new FormControl({ value: '', disabled: false }),
//       selectAll: new FormControl(true),
//     };
//     component.accessForm = new FormGroup(formControls);
//     component.data.forEach((item) => {
//       component.accessForm.patchValue({ [item.data.name]: false });
//     });
//   }
//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [TwoColumnFormComponent],
//       schemas: [CUSTOM_ELEMENTS_SCHEMA],
//       providers: [FormBuilder],
//     }).compileComponents();
//     fixture = TestBed.createComponent(TwoColumnFormComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//     initializeForm();
//     testRouteData = [...TEST_ASSIGNED_ROUTE_DATA];
//   });
//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
//   describe('ngOnInit', () => {
//     it('should set form correctly for the data passed in', () => {
//       component.data = testRouteData;
//       component.dataModel = testRouteData;
//       component.ngOnInit();
//       expect(component.accessForm.value).toEqual(expectedInitFormValues);
//       expect(component.displayedData).toEqual(testRouteData);
//     });
//   });
//   describe('ngOnChanges', () => {
//     it('no change should happen if this is the first change', () => {
//       component.displayedData = [];
//       component.ngOnChanges({});
//       expect(component.displayedData).toEqual([]);
//     });
//     it('no change should happen if there is no new value in data', () => {
//       component.displayedData = [];
//       component.ngOnChanges({});
//       expect(component.displayedData).toEqual([]);
//     });
//     it('display data and form should be updated based on changed data', () => {
//       component.data = testRouteData;
//       component.ngOnInit();
//       expect(component.accessForm.value).toEqual(expectedInitFormValues);
//     });
//     it('should call ngOnChanges and check displayedData', () => {
//       const mockData = {
//         data: {
//           previousValue: [],
//           firstChange: false,
//           currentValue: testRouteData,
//           isFirstChange: () => false,
//         },
//       };
//       component.ngOnChanges(mockData);
//       expect(component.displayedData).toEqual(testRouteData);
//     });
//   });
//   describe('onAllSelect', () => {
//     it('should mark the form as dirty after selecting all', fakeAsync(() => {
//       component.data = testRouteData;
//       component.onAllSelect();
//       tick();
//       expect(component.accessForm.dirty).toBeTrue();
//     }));
//     it('should check all checkboxes when checking select all', fakeAsync(() => {
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.data.name]: false });
//       });
//       component.onAllSelect();
//       tick();
//       component.data.forEach((item) => {
//         expect(component.accessForm.value[item.data.name]).toBeTrue();
//       });
//     }));
//     it('should uncheck all checkboxes when unchecking select all', fakeAsync(() => {
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.data.name]: true });
//       });
//       component.accessForm.patchValue({ selectAll: false });
//       component.onAllSelect();
//       tick();
//       component.data.forEach((item) => {
//         expect(component.accessForm.value[item.data.name]).toBeFalse();
//       });
//     }));
//   });
//   describe('search', () => {
//     function testSearch(
//       expectedData: EditRoutesData[],
//       expectedSearchString: string,
//     ) {
//       const searchData = {
//         detail: { value: expectedSearchString },
//       } as unknown as CustomEvent<InputChangeEventDetail>;
//       component.data = testRouteData;
//       component.displayedData = [];
//       component.search(searchData);
//       expect(component.displayedData).toEqual(expectedData);
//     }
//     it('should show all data if empty string is provided', () => {
//       testSearch(testRouteData, '');
//     });

//     it('should display correctly filtered data', () => {
//       testSearch(
//         [{ ...TEST_ASSIGNED_ROUTE_DATA[0] }],
//         TEST_ASSIGNED_ROUTE_DATA[0].data.name,
//       );
//     });
//   });
//   describe('handleClick', () => {
//     it('should emit clicked list on click of component', () => {
//       const listSpy = spyOn(component.clickedList, 'emit');
//       component.handleClick();
//       expect(listSpy).toHaveBeenCalledWith();
//     });
//   });
//   describe('onSubmitButtonClick', () => {
//     it('should reset form and displayedData', () => {
//       const expectedValues = {
//         [TEST_ASSIGNED_ROUTE_DATA[0].data.name]: null,
//         [TEST_ASSIGNED_ROUTE_DATA[1].data.name]: null,
//         [TEST_ASSIGNED_ROUTE_DATA[2].data.name]: null,
//         search: null,
//         selectAll: null,
//       };
//       component.disable = false;
//       component.displayedData = TEST_ASSIGNED_ROUTE_DATA;
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.data.name]: true });
//       });
//       component.onSubmitButtonClick();
//       expect(component.accessForm.value).toEqual(expectedValues);
//       expect(component.displayedData).toEqual(testRouteData);
//     });
//     it('should emit selected values as Item objects with selected as false', () => {
//       const spy = spyOn(component.emitSubmit, 'emit');
//       const mockData = [
//         { name: '001', selected: true },
//         { name: '002', selected: false },
//         { name: '003', selected: false },
//       ];
//       const mockDisplayData = [
//         { data: '001', selected: true },
//         { data: '002', selected: false },
//         { data: '003', selected: false },
//       ];
//       initializeForm();
//       component.data = mockData as unknown as EditRoutesData[];
//       component.displayedData = mockDisplayData as unknown as EditRoutesData[];
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({
//           [(item as unknown as { name: string }).name]: true,
//         });
//       });
//       component.onSubmitButtonClick();
//       expect(spy).toHaveBeenCalled();
//     });
//   });
//   describe('onCheckboxChanges', () => {
//     it('should uncheck select all if all values unchecked', () => {
//       component.accessForm.get('selectAll')?.setValue(true);
//       component.onCheckboxChanges();
//       expect(component.accessForm.get('selectAll')?.value).toBeFalse();
//     });
//     it('should check select all if all values checked', () => {
//       component.accessForm.get('selectAll')?.setValue(false);
//       component.accessForm
//         .get(TEST_ASSIGNED_ROUTE_DATA[0].data.name)
//         ?.setValue(true);
//       component.accessForm
//         .get(TEST_ASSIGNED_ROUTE_DATA[1].data.name)
//         ?.setValue(true);
//       component.accessForm
//         .get(TEST_ASSIGNED_ROUTE_DATA[2].data.name)
//         ?.setValue(true);
//       component.onCheckboxChanges();
//       expect(component.accessForm.get('selectAll')?.value).toBeTrue();
//     });
//   });
//   describe('clearSearch', () => {
//     it('should clear search', () => {
//       component.accessForm.get('search')?.setValue('abc');
//       component.clearSearch();
//       expect(component.accessForm.get('search')?.value).toBe('');
//     });
//   });
// });
