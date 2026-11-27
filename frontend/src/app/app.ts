import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { PortfolioService } from './core/portfolio.service';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Hero, About, Skills, Experience, Projects, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly portfolio = inject(PortfolioService).portfolio;

  constructor() {
    const title = inject(Title);
    effect(() => {
      const profile = this.portfolio.hasValue() ? this.portfolio.value().profile : null;
      if (profile) title.setTitle(`${profile.name} · ${profile.title}`);
    });
  }
}
