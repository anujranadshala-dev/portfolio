import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Education, Experience as ExperienceItem } from '../../core/models';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly items = input.required<ExperienceItem[]>();
  readonly education = input<Education[]>([]);
}
