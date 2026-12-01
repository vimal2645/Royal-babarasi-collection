import manifest from './media-manifest.json';

export interface MediaMeta {
  width: number;
  height: number;
  bytes: number;
  blurDataURL?: string;
}

const manifestMap = manifest as Record<string, MediaMeta>;

export function getMediaMeta(src: string): MediaMeta {
  return (
    manifestMap[src] ?? {
      width: 540,
      height: 1200,
      bytes: 0,
    }
  );
}
