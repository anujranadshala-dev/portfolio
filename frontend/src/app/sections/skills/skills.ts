import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SkillGroup } from '../../core/models';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  readonly groups = input.required<SkillGroup[]>();
}
