import Image from 'next/image';
import { photos, type PhotoId } from '@/lib/universe/photos';
import styles from './universe.module.css';

/** Foto real da Paloma. Os arquivos já estão no tamanho certo para a tela. */
export function Photo({ id, priority = false, className = styles.photo }: { id: PhotoId; priority?: boolean; className?: string }) {
  const { url, width, height, alt } = photos[id];
  return <Image className={className} src={url} width={width} height={height} alt={alt} priority={priority} unoptimized />;
}
