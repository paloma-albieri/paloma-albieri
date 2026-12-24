import type { ReactNode } from 'react';
import { UniverseStage } from '@/components/universe/UniverseStage';
import styles from '@/components/universe/ui/universe.module.css';

export default function UniverseLayout({ children, params }: { children: ReactNode; params: { lang: string } }) {
  // A cidade 3D ainda só existe em português; nos outros idiomas só a recepção abre, em HTML.
  return (
    <main className={styles.root}>
      {params.lang === 'pt' && <UniverseStage />}
      <div id="conteudo-principal" tabIndex={-1} className={styles.content}>{children}</div>
    </main>
  );
}
