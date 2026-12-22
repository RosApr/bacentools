import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { ConviteContribuir, ListaLinks } from '@/components/links/ListaLinks';
import { ResumoStatus } from '@/components/links/StatusLinks';
import { GRUPOS_SPB } from '@/lib/links-spb';
import { LINKS_CONFERIDOS_EM } from '@/lib/links';
import { TOOLS } from '@/lib/tools';
import { metaFerramenta } from '@/lib/seo';

const tool = TOOLS.find((t) => t.path === '/spb/links/')!;
export const metadata: Metadata = metaFerramenta(tool, 'Links oficiais do SPB e da TED: catálogo SFN, XSD, domínios, erros e grade do STR');

export default function Page() {
  return (
    <>
      <PageHeader tool={tool}>
        <ResumoStatus revisadoEm={LINKS_CONFERIDOS_EM} />
        <ConviteContribuir />
      </PageHeader>
      <ListaLinks grupos={GRUPOS_SPB} />
    </>
  );
}
