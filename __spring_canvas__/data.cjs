const titles = [
  ['filipedeschamps', 'Como organizamos o código do TabNews em um monorepo com workspaces', 128, 34],
  ['maria_dev', 'Guia prático de Next.js: getStaticProps, revalidate e cache em produção', 96, 21],
  ['joaosilva', 'Aprendi PostgreSQL do zero em 30 dias e este foi o roteiro que segui', 84, 17],
  ['anacarolina', 'Por que parei de usar useEffect para tudo (e o que uso no lugar)', 73, 29],
  ['rafael-nunes', 'Estou lançando um curso gratuito de algoritmos em português', 61, 12],
  ['luizcosta', 'Dicas de acessibilidade que todo desenvolvedor front-end deveria conhecer', 57, 9],
  ['beatriz_oliveira', 'Migrando de JavaScript para TypeScript: lições de um projeto grande', 49, 22],
  ['pedrohenrique', 'Quanto ganha um desenvolvedor júnior no Brasil em 2025?', 44, 41],
  ['camila.santos', 'Docker Compose para ambiente de desenvolvimento: o que realmente importa', 38, 8],
  ['gabrielmoura', 'Open source no Brasil: como fazer sua primeira contribuição', 31, 14],
  ['tiagoalmeida', 'Testes automatizados com Vitest: do básico ao avançado', 27, 6],
  ['julianaramos', 'Como estruturar um README que as pessoas realmente leem', 22, 5],
  ['viniciusfreitas', 'Observabilidade sem complicação: logs, métricas e traces', 18, 3],
  ['larissa_costa', 'O que eu gostaria de ter sabido antes do meu primeiro emprego em tech', 14, 11],
  ['danielpinto', 'Mostre seu projeto: um gerenciador de tarefas com Next.js e Postgres', 9, 2],
];
const now = Date.now();
const uuid = (n) => `a1b2c3d4-0000-4000-8000-${n.toString(16).padStart(12, '0')}`;
module.exports = titles.map(([u, t, coins, kids], i) => {
  const pub = new Date(now - (i * 2.5 + 1) * 3600 * 1000).toISOString();
  const slug = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  return {
    id: uuid(i + 1), owner_id: uuid(1000 + i), parent_id: null, slug, title: t, status: 'published',
    source_url: i % 5 === 4 ? 'https://example.com/' + slug : null,
    created_at: pub, updated_at: pub, published_at: pub, deleted_at: null,
    tabcoins: coins, tabcoins_credit: coins + 4, tabcoins_debit: -4, total_rows: titles.length,
    owner_username: u.replace(/[^a-zA-Z0-9]/g, ""), children_deep_count: kids,
  };
});
