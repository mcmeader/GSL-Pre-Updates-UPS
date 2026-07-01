import { Component } from '@angular/core';

@Component({
  selector: 'app-no-results-found',
  imports: [],
  templateUrl: './no-results-found.component.html',
  styleUrl: './no-results-found.component.scss',
})
export class NoResultsFoundComponent {
  readonly NO_RESULTS_FOUND_TEXT = $localize`No Results Found!`;
}
