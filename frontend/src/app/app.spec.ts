import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Portfolio } from './core/models';

const mockPortfolio: Portfolio = {
  profile: {
    name: 'Test Dev',
    title: 'Frontend Developer',
    tagline: 'Builds things.',
    location: 'Earth',
    email: 'test@example.com',
    summary: ['Hello.'],
    yearsOfExperience: 3,
    resumeUrl: null,
    socials: [],
  },
  skills: [{ category: 'Frontend', items: [{ name: 'Angular', level: 'expert' }] }],
  experience: [],
  projects: [
    { title: 'Featured', description: 'A', tech: [], repoUrl: null, liveUrl: null, featured: true },
    { title: 'Other', description: 'B', tech: [], repoUrl: null, liveUrl: null, featured: false },
  ],
  education: [{ degree: 'MCA', school: 'Test College', start: '2021', end: '2023' }],
};

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('renders the portfolio once the API responds', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    TestBed.inject(HttpTestingController).expectOne('/api/portfolio').flush(mockPortfolio);
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('Test Dev');
    // Only featured projects are shown by default.
    expect(el.querySelectorAll('#projects article').length).toBe(1);
  });

  it('shows an error state when the API fails', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    TestBed.inject(HttpTestingController)
      .expectOne('/api/portfolio')
      .flush('down', { status: 503, statusText: 'Service Unavailable' });
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Couldn't load the portfolio");
  });
});
