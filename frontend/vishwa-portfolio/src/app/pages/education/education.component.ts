import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {
  readonly entries = [
    {
      period: '2019',
      title: 'PRIMARY & SECONDARY EDUCATION',
      institution: 'Dr. B. J. Date Prashala'
    },
    {
      period: '2021',
      title: 'HIGHER SECONDARY',
      institution: 'Abasaheb Garware College, Pune'
    },
    {
      period: '2021 – 2024',
      title: 'BACHELOR OF COMPUTER SCIENCE',
      institution: 'Savitribai Phule Pune University'
    }
  ];
}
