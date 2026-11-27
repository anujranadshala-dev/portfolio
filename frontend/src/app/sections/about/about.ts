import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Profile } from '../../core/models';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .text { max-width: 46rem; font-size: 1.1rem; }
    .text p { margin: 0 0 1rem; }
  `,
  template: `
    <section class="section container" id="about">
      <h2 class="section-title"><span>01.</span> About me</h2>
      <div class="text">
        @for (paragraph of profile().summary; track $index) {
          <p>{{ paragraph }}</p>
        }
      </div>
    </section>
  `,
})
export class About {
  readonly profile = input.required<Profile>();
}
