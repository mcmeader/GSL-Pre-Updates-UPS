import { TemplateRef } from '@angular/core';
import { TemplateMarkerDirective } from './template-marker.directive';

describe('TemplateMarkerDirective', () => {
  let templateRefMock: TemplateRef<any>;
  let directive: TemplateMarkerDirective;

  beforeEach(() => {
    // Mock TemplateRef since we don’t have real Angular template here
    templateRefMock = {
      elementRef: {} as any,
      createEmbeddedView: jasmine.createSpy('createEmbeddedView'),
    } as unknown as TemplateRef<any>;

    directive = new TemplateMarkerDirective(templateRefMock);
  });

  it('should create the directive', () => {
    expect(directive).toBeTruthy();
  });

  it('should have the injected TemplateRef', () => {
    expect(directive.templateRef).toBe(templateRefMock);
  });
});
