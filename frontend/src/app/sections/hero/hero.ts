import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Profile } from '../../core/models';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-hero',
  imports: [Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  readonly profile = input.required<Profile>();
}
