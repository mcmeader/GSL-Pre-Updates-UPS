import type { AfterViewInit, OnInit } from '@angular/core';
import { Component, inject, input, signal } from '@angular/core';
import { ReactiveFormsModule, type FormGroup } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { LocationGroup } from '@models/admin/location-admin.model';
import { LocationService } from '@services/admin/location/location.service';
import { take } from 'rxjs';
import { ColumnFormComponent } from './column-form/column-form.component';
import { CONSTS } from './group.constants';
import type { TwoColumnFormData } from './group.model';

@Component({
  selector: 'app-group',
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.scss'],
  imports: [IonRow, IonCol, ColumnFormComponent, ReactiveFormsModule],
})
export class GroupComponent implements OnInit, AfterViewInit {
  private locationService = inject(LocationService);

  readonly form = input.required<FormGroup>();

  readonly CONSTANTS = CONSTS;

  assignedData = signal<TwoColumnFormData[]>([]);
  availableData = signal<TwoColumnFormData[]>([]);
  disableAssignedColumn = signal(false);
  disableAvailableColumn = signal(false);

  // Explicitly typed signals for template binding
  availableGroupsSignal = signal<TwoColumnFormData[]>([]);
  assignedGroupsSignal = signal<TwoColumnFormData[]>([]);

  private initialAssignedGroups: TwoColumnFormData[] = [];
  private initialAvailableGroups: TwoColumnFormData[] = [];

  ngOnInit(): void {
    this.initialAssignedGroups = this.cloneFormData(
      (this.locationGroups?.value ?? []) as TwoColumnFormData[],
    );

    this.availableGroupsSignal.set(
      (this.availableGroups?.value ?? []) as TwoColumnFormData[],
    );
    this.assignedGroupsSignal.set(
      (this.locationGroups?.value ?? []) as TwoColumnFormData[],
    );

    this.availableGroups?.valueChanges.subscribe(
      (value: TwoColumnFormData[]) => {
        this.availableGroupsSignal.set((value ?? []) as TwoColumnFormData[]);
      },
    );

    this.locationGroups?.valueChanges.subscribe(
      (value: TwoColumnFormData[]) => {
        this.assignedGroupsSignal.set((value ?? []) as TwoColumnFormData[]);
      },
    );
  }

  ngAfterViewInit(): void {
    this.locationService
      .getLocationGroups()
      .pipe(take(1))
      .subscribe((data) => {
        const mappedGroups = this.mapLocationGroups(
          this.sortGroups(data?.response) || [],
        );
        this.initialAvailableGroups = this.cloneFormData(mappedGroups);
        // Set form control value with new reference for zoneless change detection
        this.form()
          .get('availableGroups')
          ?.setValue([...mappedGroups]);
      });
  }

  resetToInitialValues(): void {
    this.locationGroups?.setValue(
      this.cloneFormData(this.initialAssignedGroups),
    );
    this.availableGroups?.setValue(
      this.cloneFormData(this.initialAvailableGroups),
    );
    this.disableAssignedColumn.set(false);
    this.disableAvailableColumn.set(false);
  }

  handleUpdateAssignedValues($event: TwoColumnFormData[]): void {
    const assignedValues = $event
      .filter((value) => !!value.selected)
      .map((value) => value.data);
    this.locationGroups?.setValue(assignedValues);
    this.locationGroups?.markAllAsTouched();
    this.locationGroups?.markAsDirty();
  }

  onAssignUnassign($event: TwoColumnFormData[], isAssignedData: boolean): void {
    const currentAssigned: TwoColumnFormData[] =
      this.locationGroups?.value ?? [];
    const currentAvailable: TwoColumnFormData[] =
      this.form().get('availableGroups')?.value ?? [];
    const removedCodes = new Set($event.map((item) => item?.data?.code));
    // Unassigning: remove from assigned, add to available
    if (isAssignedData) {
      // Remove unassigned items from assigned form control
      const updatedAssigned = currentAssigned.filter(
        (group) => !removedCodes.has(group.data.code),
      );
      // Assigned groups, uupdate remaining items after unassignment
      this.locationGroups?.setValue([...updatedAssigned]);
      // updating available groups, add unassigned items back to available list with selected false
      const updatedAvailable = [
        ...currentAvailable,
        ...currentAssigned
          .filter((item) => removedCodes.has(item.data.code))
          .map((item) => ({ ...item, selected: false })),
      ];
      this.form()
        .get('availableGroups')
        ?.setValue([...updatedAvailable]);
    } else {
      // Assigning: remove from available, add to assigned
      const updatedAvailable = currentAvailable.filter(
        (value) => !removedCodes.has(value.data.code),
      );
      this.form()
        .get('availableGroups')
        ?.setValue([...updatedAvailable]);

      // Add newly assigned items to assigned form control
      const addedGroups = $event.map((item) => ({
        ...item,
        selected: false,
      }));
      this.locationGroups?.setValue([...currentAssigned, ...addedGroups]);
    }

    this.locationGroups?.markAsDirty();
    this.locationGroups?.markAllAsTouched();
    this.sortValues();
  }

  onCheckValue(newValue: boolean, clickedAvailableRoutes: boolean): void {
    if (clickedAvailableRoutes) {
      this.disableAssignedColumn.set(!newValue);
    } else {
      this.disableAvailableColumn.set(!newValue);
    }
  }

  get locationGroups(): any {
    // Access the direct assignedGroups control from the form
    // (The form passed to this component has flat structure: assignedGroups, availableGroups)
    const assignedGroupsControl = this.form().get('assignedGroups');
    if (!assignedGroupsControl) {
      console.warn(
        'assignedGroups control not found in form. Available controls:',
        Object.keys(this.form().controls),
      );
    }
    return assignedGroupsControl;
  }

  get availableGroups(): any {
    // Access the direct availableGroups control from the form
    // (The form passed to this component has flat structure: assignedGroups, availableGroups)
    const availableGroupsControl = this.form().get('availableGroups');
    if (!availableGroupsControl) {
      console.warn(
        'availableGroups control not found in form. Available controls:',
        Object.keys(this.form().controls),
      );
    }
    return availableGroupsControl;
  }

  get locationGroupVals(): any {
    return this.mapLocationGroups(this.locationGroups?.value);
  }

  private mapLocationGroups(groups: LocationGroup[]): any {
    return groups?.map((value: LocationGroup) => {
      return { data: value, selected: false };
    });
  }

  private sortGroups(groups: LocationGroup[]): any {
    return groups?.sort((a, b) => a.code?.localeCompare(b.code));
  }

  private sortValues(): void {
    this.disableAssignedColumn.set(false);
    this.disableAvailableColumn.set(false);

    // Sort availableGroups form control value
    const availableGroups = this.form().get('availableGroups')?.value ?? [];
    availableGroups.sort((a: TwoColumnFormData, b: TwoColumnFormData) =>
      a.data?.code.localeCompare(b.data?.code),
    );
    this.form()
      .get('availableGroups')
      ?.setValue([...availableGroups]);

    // Sort assignedGroups form control value
    const assignedGroups = this.locationGroups?.value ?? [];
    assignedGroups.sort((a: TwoColumnFormData, b: TwoColumnFormData) =>
      a.data?.code.localeCompare(b.data?.code),
    );
    this.locationGroups?.setValue([...assignedGroups]);
  }

  private cloneFormData(values: TwoColumnFormData[]): TwoColumnFormData[] {
    return values.map((value) => ({
      ...value,
      data: { ...value.data },
      selected: false,
    }));
  }
}
