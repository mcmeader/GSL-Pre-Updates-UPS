import { Component } from '@angular/core';

@Component({
  selector: 'app-no-results-found',
  imports: [],
  templateUrl: './no-results-found.component.html',
  styleUrl: './no-results-found.component.scss',
})
export class NoResultsFoundComponent {
  NO_RESULTS_FOUND_TEXT: string = $localize`No Results Found!`;
}
