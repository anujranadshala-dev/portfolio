import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Project } from '../../core/models';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-projects',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  readonly projects = input.required<Project[]>();
  protected readonly showAll = signal(false);

  protected readonly visible = computed(() =>
    this.showAll() ? this.projects() : this.projects().filter((p) => p.featured),
  );
  protected readonly hiddenCount = computed(() => this.projects().length - this.visible().length);
}
