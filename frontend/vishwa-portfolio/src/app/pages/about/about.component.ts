import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { assetUrl, onImageError } from '../../shared/utils/image-fallback';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  readonly profileImage = assetUrl('assets/images/vishwa-profile.jpeg');
  readonly onImageError = onImageError;
  readonly highlights = [
    { value: '2+', label: 'Years Experience' },
    { value: 'FULL STACK', label: '.NET Developer' },
    { value: 'ENTERPRISE', label: 'Applications' }
  ];
}
