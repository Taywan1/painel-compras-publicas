const DATA = {"orgaos":
 [{"nome": "COMANDO DO EXERCITO", "qtd": 1630}, {"nome": "EMPRESA BRASILEIRA DE SERVICOS HOSPITALARES", "qtd": 806}, {"nome": "MMG-SECRETARIA MUN. DE ADMINIS. DE UBERLANDIA", "qtd": 735}, {"nome": "INDUSTRIA DE MATERIAL BELICO DO BRASIL", "qtd": 617}, {"nome": "INST.FED.DE EDUC.,CIENC.E TEC.DE MINAS GERAIS", "qtd": 531}, {"nome": "UNIVERSIDADE FEDERAL DE MINAS GERAIS", "qtd": 483}, {"nome": "FUNDAÇÃO DE APOIO UNIVERSITARIO - MG", "qtd": 406}, {"nome": "CONSELHO REGIONAL DE CONTABILIDADE - MG", "qtd": 392}, {"nome": "TRIBUNAL REGIONAL ELEITORAL/MG", "qtd": 345}, {"nome": "INST.FED.DE EDUC.,CIENC.E TEC.DO SUL DE MG", "qtd": 338}, {"nome": "PREFEITURA MUNICIPAL DE BELO HORIZONTE - MG", "qtd": 338}, {"nome": "DEPARTAMENTO MUN. DE AGUA ESGOTO DE UBERLANDIA", "qtd": 321}, {"nome": "PREFEITURA MUNICIPAL DE CAMPO BELO-MG", "qtd": 295}, {"nome": "COMISSAO NACIONAL DE ENERGIA NUCLEAR", "qtd": 291}, {"nome": "TRIBUNAL SUPERIOR DO TRABALHO TST", "qtd": 275}, {"nome": "FUNDACAO UNIVERSIDADE FEDERAL DE UBERLANDIA", "qtd": 264}, {"nome": "PREFEITURA MUNICIPAL DE LEOPOLDINA - MG", "qtd": 262}, {"nome": "INST.FED.DE EDUC.,CIENC.E TEC.DO NORTE DE MG", "qtd": 255}, {"nome": "PREFEITURA MUNICIPAL DE DIVINOPOLIS - MG", "qtd": 255}, {"nome": "UNIVERSIDADE FEDERAL DE ITAJUBA", "qtd": 247}], "fornecedores": [{"nome": "LABORATORIO SOUZA ASSUNC…", "qtd": 1, "valor": 1177752030.0}, {"nome": "TRANSMIRANDA TRANSPORTE…", "qtd": 1, "valor": 1126080000.0}, {"nome": "UNIMED BELO HORIZONTE CO…", "qtd": 8, "valor": 248922244.06}, {"nome": "CONSTRUTORA LUIZ COSTA LT…", "qtd": 1, "valor": 198347184.7575}, {"nome": "LCM CONSTRUCAO E COMERCI…", "qtd": 4, "valor": 187729714.81}, {"nome": "PAVIFORTE ENGENHARIA LTDA", "qtd": 1, "valor": 180876833.06}, {"nome": "INFRACON ENGENHARIA S.A", "qtd": 1, "valor": 161671173.0003}, {"nome": "VIVA SERVICOS LTDA", "qtd": 3, "valor": 136313678.2512}, {"nome": "LIMPEBRAS ENGENHARIA AMB…", "qtd": 2, "valor": 133194150.96}, {"nome": "CONSTRUTORA CENTRO LEST…", "qtd": 3, "valor": 131064210.41}], "porte": [{"porte": "DEMAIS", "forn": 2689, "res": 28890}, {"porte": "MICROEMPRESA", "forn": 6358, "res": 68692}, {"porte": "EMPRESA DE PEQUENO PORTE", "forn": 3602, "res": 57422}], "ufs": [{"uf": "SP", "qtd": 92641}, {"uf": "RJ", "qtd": 38563}, {"uf": "PR", "qtd": 24675}, {"uf": "DF", "qtd": 21145}, {"uf": "MG", "qtd": 18873}, {"uf": "RS", "qtd": 14399}, {"uf": "PE", "qtd": 11513}, {"uf": "BA", "qtd": 9490}, {"uf": "PA", "qtd": 8097}, {"uf": "ES", "qtd": 7430}], "itens": [{"id": "98542705900042025", "n": 9, "desc": "Dieta Infantil", "qtd": 3000}, {"id": "15302805900032025", "n": 35, "desc": "Material laboratório", "qtd": 12}, {"id": "15302805900022025", "n": 12, "desc": "Material laboratório", "qtd": 100}, {"id": "13005606000392025", "n": 30, "desc": "Manutenção de Veículos Leves e Pesados Manutenção de Veículos Leves e Pesados", "qtd": 1}, {"id": "15306105900282025", "n": 329, "desc": "Dobutamina Cloridrato", "qtd": 20}, {"id": "98428705900902025", "n": 10, "desc": "Memória flash", "qtd": 63}, {"id": "16012906003052025", "n": 9, "desc": "Reagente Analítico 1 tipo: conjunto completo, tipo de análise: quantitativo de lactato desidrogenase (ldh), apresentação: teste,", "qtd": 3}, {"id": "15502105900582025", "n": 41, "desc": "Endoprótese Vascular Periférica", "qtd": 10}, {"id": "16012105900402025", "n": 23, "desc": "Imipenem", "qtd": 400}, {"id": "15665405901402025", "n": 50, "desc": "Peça / Acessório - Instrumental…", "qtd": 6}]};
DATA.fornecedores = [
  {nome:"LABORATORIO SOUZA ASSUNCAO LTDA",qtd:1,valor:1177752030},
  {nome:"TRANSMIRANDA TRANSPORTE DE PASSAGEIROS LTDA",qtd:1,valor:1126080000},
  {nome:"UNIMED BELO HORIZONTE COOPERATIVA DE TRABALHO MEDICO",qtd:8,valor:248922244.06},
  {nome:"CONSTRUTORA LUIZ COSTA LTDA",qtd:1,valor:198347184.7575},
  {nome:"LCM CONSTRUCAO E COMERCIO S.A",qtd:4,valor:187729714.81},
  {nome:"PAVIFORTE ENGENHARIA LTDA",qtd:1,valor:180876833.06},
  {nome:"INFRACON ENGENHARIA S.A",qtd:1,valor:161671173.0003},
  {nome:"VIVA SERVICOS LTDA",qtd:3,valor:136313678.2512},
  {nome:"LIMPEBRAS ENGENHARIA AMBIENTAL LTDA.",qtd:2,valor:133194150.96},
  {nome:"CONSTRUTORA CENTRO LESTE ENGENHARIA LTDA",qtd:3,valor:131064210.41},
  {nome:"FUNDACAO DE DESENVOLVIMENTO DA PESQUISA",qtd:46,valor:124795439.33},
  {nome:"CEMIG DISTRIBUICAO S.A",qtd:86,valor:115582034.27},
  {nome:"EMPRESA MUNICIPAL DE PAVIMENTACAO E URBANIDADES - EMPAV",qtd:7,valor:92935256.48},
  {nome:"HUMBERTO SANTANA ENGENHEIROS CONSULTORES LTDA",qtd:1,valor:90937990.72},
  {nome:"COOPERATIVA UNIAO DOS CARRETEIROS LTDA",qtd:2,valor:84753996.96},
  {nome:"CONSTRUTORA R N V LTDA",qtd:1,valor:83027283.96},
  {nome:"VILLAGE ADMINISTRACAO E SERVICOS LTDA",qtd:33,valor:75657485.96},
  {nome:"LISDER SOLUCOES EM SERVICOS LTDA",qtd:46,valor:73466775.6},
  {nome:"TELEFONICA BRASIL S.A.",qtd:76,valor:69015201.99},
  {nome:"SANTA FE SERVICOS LTDA",qtd:19,valor:64782665.29}
];

DATA.ufs = [
  {uf:"SP",qtd:92641},{uf:"RJ",qtd:38563},{uf:"PR",qtd:24675},{uf:"DF",qtd:21145},
  {uf:"MG",qtd:18873},{uf:"RS",qtd:14399},{uf:"PE",qtd:11513},{uf:"BA",qtd:9490},
  {uf:"PA",qtd:8097},{uf:"ES",qtd:7430},{uf:"PB",qtd:7268},{uf:"CE",qtd:7180},
  {uf:"SC",qtd:6923},{uf:"RN",qtd:6695},{uf:"RO",qtd:5769},{uf:"AM",qtd:5273},
  {uf:"GO",qtd:5257},{uf:"PI",qtd:4528},{uf:"AL",qtd:4182},{uf:"MS",qtd:4144}
];

DATA.itens = [
  {id:"15325405900252024",n:13,desc:"Agulha coleta sangue a vácuo",qtd:3300},
  {id:"98412305970492025",n:13,desc:"Mesa Refeitório",qtd:96},
  {id:"09001306000622025",n:7,desc:"Ar Condicionado - Manutenção de Sistemas",qtd:2},
  {id:"16011305900112025",n:120,desc:"Cadeira",qtd:100},
  {id:"92660705900432025",n:6,desc:"Serviços de Instalação de Computadores e seus Periféricos",qtd:20},
  {id:"16011305900162025",n:3,desc:"Areia",qtd:200},
  {id:"98502105900372024",n:14,desc:"Realização de Shows / Concursos / Artísticos / Culturais",qtd:40},
  {id:"98427305900372025",n:24,desc:"Freezer",qtd:10},
  {id:"15590305900562025",n:92,desc:"Folinato de cálcio",qtd:300},
  {id:"15812305901172024",n:78,desc:"Vacina",qtd:8},
  {id:"98412305940192024",n:14,desc:"Acessório Bomba Insulina",qtd:4},
  {id:"15502105900212025",n:125,desc:"Anticorpo",qtd:3},
  {id:"98542705900152025",n:84,desc:"Brinquedo Em Geral",qtd:20},
  {id:"15325405900032025",n:118,desc:"Locação de equipamento audiovisual / som / vídeo / filmagem",qtd:20},
  {id:"92614305900032025",n:36,desc:"Escova Limpeza Geral",qtd:24},
  {id:"16800605900862025",n:36,desc:"Feltro",qtd:50},
  {id:"15590305900622025",n:26,desc:"Fenobarbital sódico",qtd:1000},
  {id:"15590305900582025",n:115,desc:"Meio de cultura",qtd:2},
  {id:"15306105900282025",n:295,desc:"Meio De Cultura",qtd:1},
  {id:"92648305900112025",n:11,desc:"Conjunto Ferramentas",qtd:2}
];

const MODALIDADES = [
  { modalidade: "Dispensa", qtd: 8227, valor: 58389137501.03 },
  { modalidade: "Pregão - Eletrônico", qtd: 6831, valor: 17269774835.83 },
  { modalidade: "Inexigibilidade", qtd: 3320, valor: 29168093763319.219 },
  { modalidade: "Concorrência - Eletrônica", qtd: 483, valor: 1948814974.1 },
  { modalidade: "Pregão - Presencial", qtd: 7, valor: 138911051.02 },
  { modalidade: "Concorrência - Presencial", qtd: 5, valor: 28463863.06 }
];

const MODALIDADES_SQL = `SELECT
  ano,
  sigla_uf,
  COALESCE(modalidade, 'Não informado') AS modalidade,
  COUNT(*) AS qtd_contratacoes,
  ROUND(SUM(COALESCE(valor_total_estimado, 0)), 2) AS valor_estimado
FROM \`basedosdados.br_mgi_compras_publicas.contratacao\`
WHERE ano = 2025
  AND sigla_uf = 'MG'
  AND id_compra IS NOT NULL
GROUP BY ano, sigla_uf, modalidade
ORDER BY qtd_contratacoes DESC
LIMIT 20;`;

const SQL = {"orgaos": "SELECT o.nome_orgao,\n       COUNT(c.id_compra)                    AS qtd_contratacoes,\n       ROUND(AVG(c.valor_total_estimado), 2) AS valor_medio,\n       MAX(c.valor_total_estimado)           AS maior_valor\nFROM `basedosdados.br_mgi_compras_publicas.orgao` o\nJOIN `basedosdados.br_mgi_compras_publicas.unidade_administrativa` u\n  ON u.codigo_orgao = o.codigo_orgao\nJOIN `basedosdados.br_mgi_compras_publicas.contratacao` c\n  ON c.codigo_unidade = u.codigo_uasg\nWHERE c.ano = 2025 AND c.sigla_uf = 'MG'\nGROUP BY o.nome_orgao\nORDER BY qtd_contratacoes DESC\nLIMIT 10;", "fornecedores": "SELECT f.nome_razao_social,\n       COUNT(*)                      AS qtd_resultados,\n       SUM(r.valor_total_homologado) AS valor_total_homologado\nFROM `basedosdados.br_mgi_compras_publicas.contratacao_item_resultado` r\nJOIN `basedosdados.br_mgi_compras_publicas.fornecedor` f\n  ON r.id_fornecedor = COALESCE(f.cnpj, f.cpf)\nWHERE r.ano = 2025\n  AND r.sigla_uf = 'MG'\n  AND r.situacao_resultado = 'Informado'\nGROUP BY f.nome_razao_social\nORDER BY valor_total_homologado DESC\nLIMIT 10;", "porte": "SELECT f.porte_empresa,\n       COUNT(DISTINCT f.nome_razao_social) AS qtd_fornecedores,\n       COUNT(*) AS qtd_resultados,\n       SUM(r.valor_total_homologado) AS valor_total\nFROM `basedosdados.br_mgi_compras_publicas.contratacao_item_resultado` r\nJOIN `basedosdados.br_mgi_compras_publicas.fornecedor` f ON r.id_fornecedor = COALESCE(f.cnpj,\n    f.cpf)\nWHERE r.ano = 2025 AND r.sigla_uf = 'MG' AND r.situacao_resultado = 'Informado'\nGROUP BY f.porte_empresa\nORDER BY valor_total DESC\nLIMIT 10;", "ufs": "SELECT sigla_uf, COUNT(*) AS qtd_contratacoes,\n       SUM(valor_total_estimado) AS valor_total, ROUND(AVG(valor_total_estimado), 2) AS\n           valor_medio\nFROM `basedosdados.br_mgi_compras_publicas.contratacao`\nWHERE ano = 2025 AND sigla_uf IS NOT NULL\nGROUP BY sigla_uf\nORDER BY qtd_contratacoes DESC\nLIMIT 10;", "itens": "SELECT c.id_compra, i.numero_item_compra, i.descricao_resumida, i.quantidade\nFROM `basedosdados.br_mgi_compras_publicas.contratacao_item` i\nJOIN `basedosdados.br_mgi_compras_publicas.contratacao` c ON c.id_compra = i.id_compra\nLEFT JOIN `basedosdados.br_mgi_compras_publicas.contratacao_item_resultado` r ON r.id_compra_item\n    = i.id_compra_item\nWHERE c.ano = 2025 AND i.ano = 2025 AND c.sigla_uf = 'MG' AND r.id_compra_item IS NULL\nLIMIT 10;"};
for (const key in SQL) {
  SQL[key] = SQL[key].replace(/LIMIT 10(?:;)?/g, 'LIMIT 20;');
}
const nf = new Intl.NumberFormat('pt-BR');
const nf1 = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

const BAR = '#3f7463';
const GOLD = '#bd5b3b';
const charts = {};

if (typeof Chart !== 'undefined') {
  Chart.defaults.font.family =
    '"Segoe UI", Aptos, Calibri, sans-serif';
  Chart.defaults.color = '#687068';
  Chart.defaults.plugins.tooltip.backgroundColor = '#18372f';
  Chart.defaults.plugins.tooltip.titleFont = { weight: '700' };
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 3;
}

function esc(value) {
  return String(value).replace(/[&<>"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[character]);
}

function norm(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function mk(id, config) {
  if (charts[id]) {
    charts[id].destroy();
  }
  if (config.data && config.data.labels) {
    const chartHeight = Math.min(
      720,
      Math.max(320, config.data.labels.length * 26 + 120)
    );
    const box = document.getElementById(id).parentElement;
    box.style.height = chartHeight + 'px';
  }
  charts[id] = new Chart(document.getElementById(id), config);
}

function wrapLabel(label, maxLength = 28) {
  const words = String(label).split(/\s+/);
  const lines = [];
  let line = '';

  words.forEach(word => {
    const next = line ? line + ' ' + word : word;
    if (next.length <= maxLength) {
      line = next;
    } else {
      if (line) lines.push(line);
      line = word.length > maxLength
        ? word.match(new RegExp('.{1,' + maxLength + '}', 'g')).join('\n')
        : word;
    }
  });

  if (line) lines.push(line);
  return lines.join('\n');
}

function table(id, columns, rows) {
  const tableElement = document.getElementById(id);
  const header = columns
    .map(column => `<th class="${column.num ? 'num' : ''}">${esc(column.h)}</th>`)
    .join('');

  const body = rows.length
    ? rows
        .map(row =>
          '<tr>' +
          columns
            .map(column =>
              `<td class="${column.num ? 'num' : ''}">${esc(column.f(row))}</td>`
            )
            .join('')
          + '</tr>'
        )
        .join('')
    : `<tr><td colspan="${columns.length}">Nenhum registro para os filtros escolhidos.</td></tr>`;

  tableElement.innerHTML =
    '<thead><tr>' + header + '</tr></thead><tbody>' + body + '</tbody>';
}

function hbar(labels, values, colors, formatLabel) {
  return {
    type: 'bar',
    data: {
      labels: labels.map(label => wrapLabel(label)),
      datasets: [{ data: values, backgroundColor: colors, borderRadius: 3 }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: context => formatLabel(context.parsed.x)
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: '#e4dfd3' },
          ticks: { callback: value => nf.format(value) }
        },
        y: {
          ticks: { autoSkip: false, font: { size: 11 } }
        }
      }
    }
  };
}

/* Órgãos */
function renderOrgaos(){
  const query = norm(document.getElementById('o-busca').value);
  const minimum = Number(document.getElementById('o-min').value);
  const order = document.getElementById('o-ord').value;
  const limit = Number(document.getElementById('o-lim').value);

  document.getElementById('o-minv').textContent = nf.format(minimum);

  let rows = DATA.orgaos
    .map((orgao, index) => ({ ...orgao, rank: index + 1 }))
    .filter(orgao =>
      orgao.qtd >= minimum &&
      norm(orgao.nome).includes(query)
    );

  if (order === 'qtd-desc') {
    rows.sort((a, b) => b.qtd - a.qtd);
  } else if (order === 'qtd-asc') {
    rows.sort((a, b) => a.qtd - b.qtd);
  } else {
    rows.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }
  rows = rows.slice(0, limit);

  mk(
    'c-orgaos',
    hbar(
      rows.map(row => `${row.rank}. ${row.nome}`),
      rows.map(row => row.qtd),
      rows.map(() => BAR),
      value => nf.format(value) + ' contratações'
    )
  );

  table('t-orgaos', [
    { h: 'Posição', num: 1, f: row => row.rank },
    { h: 'Órgão', f: row => row.nome },
    { h: 'Contratações', num: 1, f: row => nf.format(row.qtd) }
  ], rows);
}
/* Fornecedores */
function renderForn(){
  const q=norm(document.getElementById('f-busca').value), met=document.querySelector('input[name=f-met]:checked').value, ord=document.getElementById('f-ord').value;
  const limit=Number(document.getElementById('f-lim').value);
  let rows=DATA.fornecedores.map((o,i)=>({...o,rank:i+1})).filter(o=>norm(o.nome).includes(q));
  const cmp={'valor-desc':(a,b)=>b.valor-a.valor,'valor-asc':(a,b)=>a.valor-b.valor,'qtd-desc':(a,b)=>b.qtd-a.qtd||b.valor-a.valor,'nome':(a,b)=>a.nome.localeCompare(b.nome,'pt-BR')}[ord];
  rows.sort(cmp);
  rows=rows.slice(0,limit);
  const isV = met==='valor';
  document.getElementById('f-titulo').textContent = isV?'Valor homologado por fornecedor (R$ milhões)':'Resultados informados por fornecedor';
  mk('c-fornecedores',hbar(rows.map(r=>r.nome),rows.map(r=>isV?r.valor/1e6:r.qtd),rows.map(()=>isV?BAR:GOLD),v=>isV?'R$ '+nf1.format(v)+' milhões':nf.format(v)+' resultados'));
  table('t-fornecedores',[{h:'Posição',num:1,f:r=>r.rank},{h:'Fornecedor',f:r=>r.nome},{h:'Resultados informados',num:1,f:r=>nf.format(r.qtd)},{h:'Valor homologado (R$ milhões)',num:1,f:r=>nf1.format(r.valor/1e6)}],rows);
}
/* Porte */
function renderPorte(){
  const met=document.querySelector('input[name=p-met]:checked').value, isR=met==='res';
  const vals=DATA.porte.map(p=>isR?p.res:p.forn), tot=vals.reduce((a,b)=>a+b,0);
  document.getElementById('p-titulo').textContent=isR?'Resultados informados por porte':'Fornecedores distintos por porte';
  mk('c-porte',{type:'doughnut',data:{labels:DATA.porte.map(p=>p.porte),datasets:[{data:vals,backgroundColor:['#18372f','#3f7463','#bd5b3b']}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>c.label+': '+nf.format(c.parsed)+' ('+nf1.format(100*c.parsed/tot)+'%)'}}}}});
  table('t-porte',[{h:'Porte',f:r=>r.porte},{h:'Fornecedores distintos',num:1,f:r=>nf.format(r.forn)},{h:'Resultados informados',num:1,f:r=>nf.format(r.res)},{h:isR?'% dos resultados':'% dos fornecedores',num:1,f:r=>nf1.format(100*(isR?r.res:r.forn)/tot)+'%'}],DATA.porte);
}
/* UFs */
function renderUfs(){
  const n=+document.getElementById('u-lim').value, hl=document.getElementById('u-mg').checked;
  const rows=DATA.ufs.slice(0,n).map((u,i)=>({...u,rank:i+1}));
  mk('c-ufs',{type:'bar',data:{labels:rows.map(r=>r.uf),datasets:[{data:rows.map(r=>r.qtd),backgroundColor:rows.map(r=>hl&&r.uf==='MG'?GOLD:BAR),borderRadius:3}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>nf.format(c.parsed.y)+' contratações'}}},scales:{y:{beginAtZero:true,grid:{color:'#e4dfd3'},ticks:{callback:v=>nf.format(v)}}}}});
  table('t-ufs',[{h:'Posição',num:1,f:r=>r.rank},{h:'UF',f:r=>r.uf},{h:'Contratações em 2025',num:1,f:r=>nf.format(r.qtd)}],rows);
}
/* Modalidades */
function renderModalidades(){
  const met=document.querySelector('input[name=m-met]:checked').value;
  const isQtd=met==='qtd';
  const rows=[...MODALIDADES].sort((a,b)=>isQtd?b.qtd-a.qtd:b.valor-a.valor);
  document.getElementById('m-titulo').textContent=isQtd
    ? 'Contratações por modalidade (MG, 2025)'
    : 'Valor estimado por modalidade (R$ bilhões)';
  document.getElementById('sql-modalidades').textContent=MODALIDADES_SQL;
  mk('c-modalidades',hbar(
    rows.map(r=>r.modalidade),
    rows.map(r=>isQtd?r.qtd:r.valor/1e9),
    rows.map(()=>isQtd?BAR:GOLD),
    v=>isQtd?nf.format(v)+' contratações':'R$ '+nf1.format(v)+' bilhões'
  ));
  table('t-modalidades',[
    {h:'Modalidade',f:r=>r.modalidade},
    {h:'Contratações',num:1,f:r=>nf.format(r.qtd)},
    {h:'Valor estimado (R$ bilhões)',num:1,f:r=>nf1.format(r.valor/1e9)}
  ],rows);
}
/* Itens */
function renderItens(){
  const q=norm(document.getElementById('i-busca').value), ord=document.getElementById('i-ord').value;
  const limit=Number(document.getElementById('i-lim').value);
  let rows=DATA.itens.filter(i=>norm(i.desc).includes(q));
  const cmp={'qtd-desc':(a,b)=>b.qtd-a.qtd,'qtd-asc':(a,b)=>a.qtd-b.qtd,'desc':(a,b)=>a.desc.localeCompare(b.desc,'pt-BR')}[ord]; rows.sort(cmp);
  const total=rows.length;
  rows=rows.slice(0,limit);
  document.getElementById('i-cont').textContent=rows.length+' de '+total+' itens exibidos';
  table('t-itens',[{h:'id_compra',f:r=>r.id},{h:'Item',num:1,f:r=>r.n},{h:'Descrição resumida',f:r=>r.desc},{h:'Quantidade',num:1,f:r=>nf.format(r.qtd)}],rows);
}
const renderers = {
  orgaos: renderOrgaos,
  fornecedores: renderForn,
  porte: renderPorte,
  ufs: renderUfs,
  modalidades: renderModalidades,
  itens: renderItens
};

function show(tab) {
  document.querySelectorAll('nav button').forEach(button => {
    button.setAttribute(
      'aria-selected',
      button.dataset.tab === tab
    );
  });

  document.querySelectorAll('.panel').forEach(panel => {
    panel.hidden = panel.id !== 'p-' + tab;
  });

  renderers[tab]();
}

document.querySelectorAll('nav button').forEach(button => {
  button.addEventListener('click', () => show(button.dataset.tab));
});

[
  ['o-busca', 'input', renderOrgaos],
  ['o-min', 'input', renderOrgaos],
  ['o-ord', 'change', renderOrgaos],
  ['o-lim', 'change', renderOrgaos],
  ['f-busca', 'input', renderForn],
  ['f-ord', 'change', renderForn],
  ['f-lim', 'change', renderForn],
  ['f-valor', 'change', renderForn],
  ['f-qtd', 'change', renderForn],
  ['p-res', 'change', renderPorte],
  ['p-forn', 'change', renderPorte],
  ['u-lim', 'change', renderUfs],
  ['u-mg', 'change', renderUfs],
  ['m-qtd', 'change', renderModalidades],
  ['m-valor', 'change', renderModalidades],
  ['i-busca', 'input', renderItens],
  ['i-ord', 'change', renderItens],
  ['i-lim', 'change', renderItens]
].forEach(([id, eventName, handler]) => {
  document
    .getElementById(id)
    .addEventListener(eventName, handler);
});

for (const key in SQL) {
  const element = document.getElementById('sql-' + key);
  if (element) {
    element.textContent = SQL[key];
  }
}

document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click', () => {
    const sqlText = document
      .getElementById(button.dataset.sql)
      .textContent;

    const copied = navigator.clipboard
      ? navigator.clipboard.writeText(sqlText)
      : Promise.reject();

    copied
      .then(() => {
        button.textContent = 'SQL copiado';
        setTimeout(() => {
          button.textContent = 'Copiar SQL';
        }, 1500);
      })
      .catch(() => {
        const range = document.createRange();
        range.selectNodeContents(
          document.getElementById(button.dataset.sql)
        );
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      });
  });
});
show('orgaos');
