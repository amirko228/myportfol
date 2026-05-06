'use client';

import { MiraBeautyCover } from './MiraBeautyCover';
import { JelezBetonCover } from './JelezBetonCover';
import { TrashMapCover } from './TrashMapCover';
import { VikingPubCover } from './VikingPubCover';

interface Props {
  slug: string;
  className?: string;
  compact?: boolean;
}

export function ProjectCover({ slug, className, compact }: Props) {
  switch (slug) {
    case 'mira-beauty':
      return <MiraBeautyCover className={className} compact={compact} />;
    case 'jelez-beton':
      return <JelezBetonCover className={className} compact={compact} />;
    case 'trashmap':
      return <TrashMapCover className={className} compact={compact} />;
    case 'viking-pub':
      return <VikingPubCover className={className} compact={compact} />;
    default:
      return <div className={className} />;
  }
}
