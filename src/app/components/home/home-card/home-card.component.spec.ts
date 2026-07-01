import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HomeCardComponent } from './home-card.component';

describe('HomeCardComponent', () => {
  let fixture: ComponentFixture<HomeCardComponent>;
  let component: HomeCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('buttonText', 'Learn more');
    fixture.componentRef.setInput('imageSrc', 'https://example.com/img.png');
    fixture.componentRef.setInput('bodyText', 'This is the card body.');
    fixture.componentRef.setInput('headerText', 'Welcome');

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose inputs via signals', () => {
    expect(component.buttonText()).toBe('Learn more');
    expect(component.imageSrc()).toBe('https://example.com/img.png');
    expect(component.bodyText()).toBe('This is the card body.');
    expect(component.headerText()).toBe('Welcome');
  });

  it('should render header/body/button text in the DOM', () => {
    const host: HTMLElement = fixture.nativeElement;
    const title = host.querySelector('ion-card-title');
    expect(title?.textContent?.trim()).toBe('Welcome');

    const content = host.querySelector('ion-card-content');
    expect(content?.textContent).toContain('This is the card body.');

    const button = host.querySelector('ion-button');
    expect(button?.textContent).toContain('Learn more');
  });

  it('should emit `buttonClick` when the button is clicked', () => {
    const spy = jasmine.createSpy('buttonClick');
    component.buttonClick.subscribe(spy);

    const buttonDe = fixture.debugElement.query(By.css('ion-button'));
    buttonDe.triggerEventHandler('click', new MouseEvent('click'));
    fixture.detectChanges();

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should allow updating inputs after init (setInput) and reflect in DOM', async () => {
    fixture.componentRef.setInput('buttonText', 'Go');
    fixture.componentRef.setInput('bodyText', 'Updated body');
    fixture.componentRef.setInput('headerText', 'Hello again');
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelector('ion-card-title')?.textContent?.trim()).toBe(
      'Hello again',
    );
    expect(host.querySelector('ion-card-content')?.textContent).toContain(
      'Updated body',
    );
    expect(host.querySelector('ion-button')?.textContent).toContain('Go');
  });
});
