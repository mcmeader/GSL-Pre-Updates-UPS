import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TableFilterUtilsService {
  /**
   *
   * Create custom filter for table
   * @private
   * @return {*}  {(data: T, filter: string) => boolean}
   * @memberof TableFilterUtilsService
   */
  createCustomFilter<T>(
    dateColumnField?: string,
    timeColumnField?: string,
    dropdownColumnFields?: string[],
    multiDateColumnFields?: string[],
  ): (data: T, filter: string) => boolean {
    return (data: T, filter: string) => {
      const filters = JSON.parse(filter);

      return Object.keys(filters).every((filterKey) => {
        //Allows opening of row if filters are applied already
        if (filters[filterKey] === '') {
          return true;
        }
        return this.filterByColumn(
          filterKey,
          data,
          filters,
          dateColumnField,
          timeColumnField,
          dropdownColumnFields,
          multiDateColumnFields,
        );
      });
    };
  }

  /**
   * Filter column by column id
   *
   * @private
   * @param {string} filterKey
   * @param {*} data
   * @param {*} filters
   * @return {*}
   * @memberof TableFilterUtilsService
   */
  private filterByColumn<T>(
    filterKey: string,
    data: T & { date: string; time: string },
    filters: T,
    dateColumnField = 'date',
    timeColumnField = 'time',
    dropdownColumnFields: string[] = [],
    multiDateColumnFields: string[] = [],
  ) {
    if (dropdownColumnFields.includes(filterKey)) {
      const value = filters[filterKey as keyof T];
      const rowValue = data[filterKey as keyof T];
      const searchData = rowValue?.toString().toLowerCase() || '';
      const searchValue = value?.toString().toLowerCase() || '';
      if (searchValue) {
        return searchValue.includes(searchData);
      }
      return searchData.includes(searchValue);
    }
    if (
      multiDateColumnFields.length &&
      multiDateColumnFields.includes(filterKey)
    ) {
      const activeFilter = multiDateColumnFields.find(
        (field) => field === filterKey,
      );
      if (filters[activeFilter as keyof T] !== '') {
        const filteredStartDate = new Date(
          filters[activeFilter as keyof T] as string,
        );
        const dataDate = new Date(data[activeFilter as keyof T] as string);
        if (dataDate.getTime() === filteredStartDate.getTime()) {
          return true;
        }
      }
      return false;
    }

    switch (filterKey) {
      case dateColumnField: {
        if (filters[dateColumnField as keyof T] !== '') {
          const filteredStartDate = new Date(
            filters[dateColumnField as keyof T] as string,
          );
          const dataDate = new Date(data[dateColumnField as keyof T] as string);

          if (dataDate.getTime() === filteredStartDate.getTime()) {
            return true;
          }
        }
        return false;
      }
      case timeColumnField: {
        return (data[timeColumnField as keyof T] as string).includes(
          filters[timeColumnField as keyof T] as string,
        );
      }

      default:
        return this.setDefaults(filters, data, filterKey);
    }
  }

  /**
   * return default values
   *
   * @private
   * @param {string} filterKey
   * @param {*} data
   * @param {*} filters
   * @return {*}
   * @memberof TableFilterUtilsService
   */
  private setDefaults<T>(filters: T, data: T, filterKey: string) {
    const value = filters[filterKey as keyof T];
    const rowValue = data[filterKey as keyof T];
    const searchData = rowValue?.toString().toLowerCase() || '';
    const searchValue = value?.toString().toLowerCase() || '';
    return searchData.includes(searchValue);
  }
  /**
   *  Calculates span values for grouped data based on the specified fields
   * @return number[]
   * @memberof TableFilterUtilsService
   */
  getGroupSpans(
    paths: string[] | null,
    data: Record<string, unknown>[],
  ): number[] {
    if (!paths || paths.length === 0) {
      return new Array(data.length).fill(0).fill(data.length, 0, 1);
    }

    const [currentPath, ...remainingPaths] = paths; // Destructure paths

    // Create a unique list of items based on the current path
    const uniqueItems = Array.from(
      new Set(data.map((item) => item[currentPath])),
    );

    // Recursively calculate spans for each unique item
    return uniqueItems
      .map((uniqueItem) =>
        this.getGroupSpans(
          remainingPaths,
          data.filter((item) => uniqueItem === item[currentPath]),
        ),
      )
      .flat();
  }
}
