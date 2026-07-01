// import { CUSTOM_ELEMENTS_SCHEMA, SimpleChanges } from '@angular/core';
// import {
//   ComponentFixture,
//   TestBed,
//   fakeAsync,
//   tick,
// } from '@angular/core/testing';
// import { FormControl, FormGroup } from '@angular/forms';
// import { Items } from '../../../../core/models/common/items.model';
// import { TwoColumnFormComponent } from './two-column-form.component';
// import { TEST_ASSIGNED_ROUTE_DATA } from './two-column-form.constants';
// describe('TwoColumnFormComponent', () => {
//   let component: TwoColumnFormComponent;
//   let fixture: ComponentFixture<TwoColumnFormComponent>;
//   let testRouteData = [...TEST_ASSIGNED_ROUTE_DATA];
//   const expectedInitFormValues = {
//     '001': false,
//     '002': false,
//     '003': false,
//     '004': false,
//     '005': false,
//     '006': false,
//     search: '',
//     selectAll: false,
//   };
//   function initializeForm() {
//     component.data = testRouteData;
//     let formControls = {};
//     component.dataModel.forEach((item) => {
//       component.accessForm.removeControl(item.id);
//     });
//     component.data.forEach((item: Items) => {
//       formControls = {
//         ...formControls,
//         [item.id]: new FormControl(false),
//       };
//     });
//     formControls = {
//       ...formControls,
//       search: new FormControl({ value: '', disabled: false }),
//       selectAll: new FormControl(true),
//     };
//     component.accessForm = new FormGroup(formControls);
//     component.data.forEach((item) => {
//       component.accessForm.patchValue({ [item.id]: false });
//     });
//   }
//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [TwoColumnFormComponent],
//       schemas: [CUSTOM_ELEMENTS_SCHEMA],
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
//           isFirstChange: () => true,
//         },
//       } as SimpleChanges;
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
//         component.accessForm.patchValue({ [item.id]: false });
//       });
//       component.onAllSelect();
//       tick();
//       component.data.forEach((item) => {
//         expect(component.accessForm.value[item.id]).toBeTrue();
//       });
//     }));
//     it('should uncheck all checkboxes when unchecking select all', fakeAsync(() => {
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.id]: true });
//       });
//       component.accessForm.patchValue({ selectAll: false });
//       component.onAllSelect();
//       tick();
//       component.data.forEach((item) => {
//         expect(component.accessForm.value[item.id]).toBeFalse();
//       });
//     }));
//   });
//   describe('search', () => {
//     function testSearch(expectedData: Items[], expectedSearchString: string) {
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.id]: false });
//       });
//       const searchData = {
//         target: { value: expectedSearchString },
//       } as unknown as CustomEvent;
//       component.data = testRouteData;
//       component.displayedData = [];
//       component.search(searchData);
//       expect(component.displayedData).toEqual(expectedData);
//     }
//     it('should show all data if empty string is provided', () => {
//       testSearch(testRouteData, '');
//     });
//     // Fix the test
//     it('should display correctly filtered data', () => {
//       const expectedData = [{ id: '001', selected: false }];
//       testSearch(expectedData, '001');
//     });
//   });
//   describe('handleClick', () => {
//     it('should emit clicked list on click of component', () => {
//       const listSpy = spyOn(component.clickedList, 'emit');
//       component.handleClick();
//       expect(listSpy).toHaveBeenCalledWith('');
//     });
//   });
//   describe('onSubmitButtonClick', () => {
//     //TODO: Fix this test from failing intermittadly
//     xit('should emit selected values as Item objects with selected as false', () => {
//       const spy = spyOn(component.emitSubmit, 'emit');
//       initializeForm();
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.id]: true });
//       });
//       component.onSubmitButtonClick();
//       expect(spy).toHaveBeenCalled();
//     });
//     it('should reset form and displayedData', () => {
//       const expectedValues = {
//         '001': null,
//         '002': null,
//         '003': null,
//         '004': null,
//         '005': null,
//         '006': null,
//         search: null,
//         selectAll: null,
//       };
//       component.disable = false;
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({ [item.id]: true });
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
//         { id: '001', selected: true },
//         { id: '002', selected: false },
//         { id: '003', selected: false },
//       ];
//       initializeForm();
//       component.data = mockData as unknown as Items[];
//       component.displayedData = mockDisplayData as unknown as Items[];
//       component.data.forEach((item) => {
//         component.accessForm.patchValue({
//           [(item as unknown as { name: string }).name]: true,
//         });
//       });
//       component.labelField = 'name' as keyof Items;
//       component.hasIndex = true;
//       component.onSubmitButtonClick();
//       expect(spy).toHaveBeenCalled();
//     });
//   });
//   describe('onCheckboxChanges', () => {
//     it('should remove 1 item from selectedItem array', () => {
//       component.displayedData = [{ id: 'Group 1', selected: false }];
//       component.selectedItems = [{ id: 'Group 1', selected: false }];
//       const event = {
//         target: {
//           value: false,
//         },
//       } as unknown as CustomEvent;
//       component.onCheckboxChanges(0, event);
//       expect(component.selectedItems.length).toBe(0);
//     });
//     it('should push 1 item in selectedItem array', () => {
//       component.displayedData = [
//         { id: 'Group 1', selected: false },
//         { id: 'Group 2', selected: false },
//       ];
//       component.selectedItems = [{ id: 'Group 1', selected: false }];
//       const event = {
//         target: {
//           value: true,
//         },
//       } as unknown as CustomEvent;
//       component.onCheckboxChanges(1, event);
//       expect(component.selectedItems.length).toBe(2);
//     });
//   });
//   describe('clearSearch', () => {
//     it('should clear search', () => {
//       component.clearSearch();
//       expect(component.accessForm.get('search')?.value).toBe('');
//     });
//   });
// });
