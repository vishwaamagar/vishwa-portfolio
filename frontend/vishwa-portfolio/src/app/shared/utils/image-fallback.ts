export function assetUrl(path: string): string {
  const relative = path.replace(/^\//, '');
  if (typeof document === 'undefined') {
    return relative;
  }

  return new URL(relative, document.baseURI).href;
}

export const IMAGE_FALLBACK = 'assets/images/image-fallback.png';

export function onImageError(event: Event): void {
  const img = event.target as HTMLImageElement | null;
  if (!img || img.dataset['fallback'] === '1') {
    return;
  }

  img.dataset['fallback'] = '1';
  img.src = assetUrl(IMAGE_FALLBACK);
}
