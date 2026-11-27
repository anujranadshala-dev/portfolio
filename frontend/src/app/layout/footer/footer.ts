import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    footer { border-top: 1px solid var(--border); padding: 2rem 0; color: var(--muted); font-size: 0.9rem; }
    .container { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; }
  `,
  template: `
    <footer>
      <div class="container">
        <span>© {{ year }} {{ name() }}</span>
        <span>Built with Angular 22 &amp; FastAPI</span>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly name = input('');
  protected readonly year = new Date().getFullYear();
}
