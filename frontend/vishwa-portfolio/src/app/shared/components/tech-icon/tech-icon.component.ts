import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  standalone: true,
  templateUrl: './tech-icon.component.html',
  styleUrl: './tech-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechIconComponent {
  @Input() logo = '';
}
