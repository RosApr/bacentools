import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { LINKS_CONFERIDOS_EM, type GrupoLinks } from '@/lib/links';
import { dataBR } from '@/lib/mudancas';
import { MarcaQuebrado } from './StatusLinks';

const ROTULO = { pdf: 'PDF', zip: 'ZIP', xls: 'Planilha', pagina: 'Página', norma: 'Norma', codigo: 'GitHub' } as const;

const REPO = 'https://github.com/vieiraes/bacentools';

/** Convite para avisar ou corrigir um link: quem contribui ganha crédito nas Novidades. */
export function ConviteContribuir() {
  return (
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }} data-testid="convite-contribuir">
      Achou um link quebrado ou uma versão nova? <Link href={`${REPO}/issues/new/choose`}>Avise no GitHub</Link> ou{' '}
      <Link href={`${REPO}/blob/main/CONTRIBUTING.md#sua-primeira-contribuição`}>mande a correção</Link>: quem contribui ganha crédito
      na página de <Link component={NextLink} href="/novidades/">Novidades</Link>.
    </Typography>
  );
}

/** Grupos de links oficiais (páginas de links do Pix e do SPB), com a marca da verificação semanal. */
export function ListaLinks({ grupos }: { grupos: GrupoLinks[] }) {
  return (
    <Stack spacing={3}>
      {grupos.map((g) => (
        <Card key={g.id} component="section" id={g.id} aria-labelledby={`${g.id}-titulo`}>
          <CardContent>
            <Typography variant="h2" id={`${g.id}-titulo`}>{g.titulo}</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>{g.descricao}</Typography>
            <List disablePadding sx={{ mt: 1 }}>
              {g.links.map((l) => (
                <ListItem key={l.url} disableGutters divider sx={{ display: 'block', py: 1.25 }}>
                  <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                    <Link href={l.url} target="_blank" rel="noopener" sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>{l.titulo}</Link>
                    <Chip size="small" variant="outlined" label={ROTULO[l.tipo]} />
                    {l.versao && <Chip size="small" color="primary" variant="outlined" label={`versão ${l.versao}`} />}
                    {l.versao && (
                      <Chip
                        size="small"
                        variant="outlined"
                        data-testid="conferido-em"
                        title="Data em que conferimos no site do BCB que esta é a versão vigente"
                        label={`conferido em ${dataBR(l.conferidoEm ?? LINKS_CONFERIDOS_EM)}`}
                      />
                    )}
                    <MarcaQuebrado url={l.url} />
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>{l.descricao}</Typography>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
