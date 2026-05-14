const projects = [
  {
    area:'Infraestrutura laboratorial',
    title:'Centro de Referência em Geociências',
    summary:'Melhoria de infraestrutura laboratorial do Centro de Referência em Geociências, com foco em atualização de equipamentos, expansão de capacidade analítica e suporte a projetos estratégicos do SGB.',
    link:'#',
    bg:'bg1'
  },
  {
    area:'Museu e laboratórios',
    title:'Revitalização do Museu de Ciências da Terra',
    summary:'Projeto voltado à revitalização do Museu de Ciências da Terra e de seus laboratórios associados, fortalecendo difusão científica, conservação de acervos e integração com pesquisa aplicada.',
    link:'#',
    bg:'bg2'
  },
  {
    area:'Rochas e fluidos',
    title:'Rede SGB de P&amp;D – Unidade Caeté',
    summary:'Estruturação da rede de P&amp;D com rochas e fluidos de bacias petrolíferas na unidade Caeté, ampliando a capacidade de investigação laboratorial e integração de dados.',
    link:'#',
    bg:'bg3'
  },
  {
    area:'Rochas e fluidos',
    title:'Rede SGB de P&amp;D – Unidade URCA',
    summary:'Ampliação da rede de P&amp;D com rochas e fluidos de bacias petrolíferas na unidade URCA, articulando infraestrutura, ensaios laboratoriais e suporte técnico-científico.',
    link:'#',
    bg:'bg4'
  },
  {
    area:'Litotecas',
    title:'Aquisição de equipamentos para CRGe Litotecas',
    summary:'Modernização da infraestrutura para litotecas, com aquisição de equipamentos destinados à preservação, organização e aproveitamento científico de coleções geológicas.',
    link:'#',
    bg:'bg1'
  },
  {
    area:'Ciência básica e aplicada',
    title:'Arquitetura da Litosfera e Processos Mineralizantes',
    summary:'Linha de pesquisa que integra dados geológicos, estruturais e analíticos para compreender a arquitetura da litosfera e sua relação com processos mineralizantes.',
    link:'#',
    bg:'bg2'
  }
];

const publications = [
  {
    title:'Em busca do registro da Terra Primitiva: proveniência de zircões detríticos em drenagens e rios atuais',
    authors:'Equipe CGA et al.',
    abstract:'Estudo voltado à proveniência de zircões detríticos em seções Meso-Paleoarqueanas do Cráton São Francisco, integrando geocronologia, proveniência sedimentar e interpretação da evolução crustal.',
    link:'#',
    style:'pub1'
  },
  {
    title:'Potencial do Território Brasileiro para Hidrogênio – Energia Limpa e Renovável',
    authors:'Pesquisadores do CGA',
    abstract:'Síntese técnica sobre potencial territorial, condicionantes geocientíficos e oportunidades para desenvolvimento de rotas energéticas limpas e renováveis no Brasil.',
    link:'#',
    style:'pub2'
  },
  {
    title:'Integração laboratorial e geodados para pesquisa aplicada em geociências',
    authors:'Autores CGA / SGB',
    abstract:'Discussão sobre integração entre infraestrutura laboratorial, bases de dados e fluxos de trabalho voltados à produção de conhecimento aplicado e suporte à tomada de decisão.',
    link:'#',
    style:'pub3'
  },
  {
    title:'Soluções em P&amp;D para rochas e fluidos de bacias petrolíferas',
    authors:'Equipe da Rede SGB',
    abstract:'Apresenta capacidades de P&amp;D associadas às unidades da rede SGB para rochas e fluidos, com ênfase em ensaios, organização de dados e aplicação institucional.',
    link:'#',
    style:'pub4'
  }
];

const partnerLogos = [
  { name:'SGB', label:'Serviço Geológico do Brasil' },
  { name:'MME', label:'Ministério de Minas e Energia' },
  { name:'Governo Federal', label:'Brasil' },
  { name:'CGA', label:'Centro de Geociências Aplicadas' },
  { name:'P&amp;D', label:'Rede de Pesquisa' },
  { name:'Museu', label:'Ciências da Terra' }
];

const researchers = [
  'Noevaldo','Carlos','Chris','Oderson','Rodrigo','Elias','Leandro','Maurício','Leonardo','Eugênio','Marco'
];
const support = ['Kotaro','Mayse','Bruno','Lorrane','Rogério','Fernanda','Luiz'];

const projectTrack = document.getElementById('projectTrack');
const publicationList = document.getElementById('publicationList');
const allPublicationsGrid = document.getElementById('allPublicationsGrid');
const partnerTrack = document.getElementById('partnerTrack');
const researchTeam = document.getElementById('researchTeam');
const supportTeam = document.getElementById('supportTeam');

function initials(name){
  return name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase();
}

function renderProjects(){
  // agora usa <a> para garantir navegação mesmo se algum listener falhar
  projectTrack.innerHTML = projects.map((item, index) => {
    const href = (index === 0) ? 'centro-referencia-geociencias.html'
               : (index === 1) ? 'revitalizacao-museu.html'
               : (index === 2) ? 'rede-sgb-pd-caete.html'
               : '#';
    return `
      <a class="project-card" data-type="project" data-index="${index}" href="${href}">
        <div class="project-media ${item.bg}"></div>
        <div class="project-content">
          <div class="project-chip">${item.area}</div>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
      </a>
    `;
  }).join('');
}

function publicationCard(item, index){
  // publicaçõess agora têm <a> com href para fallback/SEO
  const href = `publication-detail.html?id=${index}`;
  return `
    <a class="publication-card" data-type="publication" data-index="${index}" href="${href}">
      <div class="publication-thumb ${item.style}"></div>
      <div class="publication-text">
        <h3>${item.title}</h3>
        <div class="publication-meta">${item.authors}</div>
        <p>${item.abstract}</p>
      </div>
    </a>
  `;
}

function renderPublications(){
  publicationList.innerHTML = publications.slice(0,4).map(publicationCard).join('');
  allPublicationsGrid.innerHTML = publications.map(publicationCard).join('');
}

function renderPartners(){
  partnerTrack.innerHTML = partnerLogos.map(item => `
    <div class="logo-slide" aria-label="${item.label}">
      <div class="logo-mark">${item.name}<small>${item.label}</small></div>
    </div>
  `).join('');
}

function renderMembers(target, list){
  if(!target){
    console.warn('renderMembers: target não encontrado');
    return;
  }
  target.innerHTML = list.map(name => `
    <div class="member-card">
      <div class="avatar">${initials(name)}</div>
      <h4>${name}</h4>
      <p>${target.id === 'supportTeam' ? 'Apoio técnico e administrativo' : 'Pesquisador(a) do CGA'}</p>
    </div>
  `).join('');
}

/* utilitário: tenta obter elemento por id várias vezes antes de desistir */
function waitForEl(id, cb, attempts = 40, interval = 60){
  let tries = 0;
  const tick = () => {
    const el = document.getElementById(id);
    if(el){ cb(el); return; }
    tries++;
    if(tries >= attempts){
      console.warn(`waitForEl: elemento "${id}" não encontrado após ${tries} tentativas.`);
      return;
    }
    setTimeout(tick, interval);
  };
  tick();
}

/* Inicialização segura: renderiza listas e depois inicializa carrosséis.
   Garante que a renderização dos pesquisadores seja feita mesmo se houve
   conflito ou timing diferente entre scripts. */
document.addEventListener('DOMContentLoaded', () => {
  try {
    if (typeof renderProjects === 'function') renderProjects();
    if (typeof renderPublications === 'function') renderPublications();
    if (typeof renderPartners === 'function') renderPartners();
  } catch (err) {
    console.error('Erro ao renderizar coleções iniciais:', err);
  }

  // Renderiza membros com espera robusta
  try {
    waitForEl('researchTeam', el => {
      renderMembers(el, researchers);
      console.info('researchTeam: renderizado');
    });
    waitForEl('supportTeam', el => {
      renderMembers(el, support);
      console.info('supportTeam: renderizado');
    });

    // fallback: se após 500ms ainda não houver filhos, força render
    setTimeout(() => {
      const rt = document.getElementById('researchTeam');
      const st = document.getElementById('supportTeam');
      if (rt && rt.children.length === 0) {
        console.warn('Fallback render: researchTeam vazio, forçando renderMembers()');
        renderMembers(rt, researchers);
      }
      if (st && st.children.length === 0) {
        console.warn('Fallback render: supportTeam vazio, forçando renderMembers()');
        renderMembers(st, support);
      }
    }, 500);
  } catch (err) {
    console.error('Erro ao renderizar membros:', err);
  }

  // inicializa carrosséis somente depois que os tracks foram preenchidos
  try {
    if (typeof setupCarousel === 'function') setupCarousel('.carousel');
  } catch (err) {
    console.error('Erro ao inicializar carrossel:', err);
  }
});

/* resto do código permanece inalterado */
const overlay = document.getElementById('detailOverlay');
const detailCover = document.getElementById('detailCover');
const detailTitle = document.getElementById('detailTitle');
const detailMeta = document.getElementById('detailMeta');
const detailAbstract = document.getElementById('detailAbstract');
const detailLink = document.getElementById('detailLink');

function openDetail(type, index){
  const item = type === 'project' ? projects[index] : publications[index];
  const bgClass = item.bg || item.style || 'bg1';
  detailCover.className = `detail-cover ${type === 'project' ? 'project-media' : 'publication-thumb'} ${bgClass}`;
  detailTitle.innerHTML = item.title;
  detailMeta.textContent = type === 'project' ? item.area : item.authors;
  detailAbstract.textContent = item.summary || item.abstract;
  detailLink.textContent = type === 'project' ? 'Abrir página do projeto' : 'Abrir página da publicação';
  detailLink.href = item.link || '#';
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

document.addEventListener('click', e => {
  // se clicou em um link, deixa a navegação acontecer (fallback via href)
  const link = e.target.closest('a[href]');
  if (link) return;

  const card = e.target.closest('[data-type]');
  if (!card) return;

  // se for card que não é <a>, trata como antes (abrir overlay, etc.)
  if (card.dataset.type === 'project') {
    const idx = Number(card.dataset.index);
    // apenas abrir overlay para projetos sem página dedicada
    if (idx > 2) { openDetail('project', idx); }
    return;
  }

  if (card.dataset.type === 'publication') {
    const idx = Number(card.dataset.index);
    // caso queira forçar navegação via JS (não necessário) comente a linha abaixo
    // window.location.href = 'publication-detail.html?id=' + idx;
    // usamos fallback via <a>, então não precisa fazer nada aqui
    return;
  }
});

document.querySelector('.close-detail').addEventListener('click', closeDetail);
overlay.addEventListener('click', e => { if(e.target === overlay) closeDetail(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeDetail(); });

function closeDetail(){
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

const homePage = document.getElementById('homePage');
const allPublicationsPage = document.getElementById('allPublicationsPage');
const showAllPublications = document.getElementById('showAllPublications');
const backToHome = document.getElementById('backToHome');

showAllPublications.addEventListener('click', () => {
  homePage.style.display = 'none';
  allPublicationsPage.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToHome.addEventListener('click', () => {
  homePage.style.display = 'block';
  allPublicationsPage.style.display = 'none';
  document.getElementById('publicacoes').scrollIntoView({ behavior:'smooth' });
});

function setupCarousel(rootSelector){
  document.querySelectorAll(rootSelector).forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const wrap = carousel.querySelector('.carousel-track-wrap');
    if(!track || !wrap) return; // evita erros se estrutura diferente

    const prev = carousel.querySelector('.prev');
    const next = carousel.querySelector('.next');
    let index = 0;

    function stepWidth(){
      const first = track.children[0];
      if(!first) return 0;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      return first.getBoundingClientRect().width + gap;
    }

    function maxIndex(){
      const first = track.children[0];
      if(!first) return 0;
      const visible = Math.max(1, Math.floor(wrap.clientWidth / first.getBoundingClientRect().width));
      return Math.max(0, track.children.length - visible);
    }

    function update(){
      index = Math.max(0, Math.min(index, maxIndex()));
      track.style.transform = `translateX(${-index * stepWidth()}px)`;
    }

    if(prev) prev.addEventListener('click', () => { index = Math.max(0, index - 1); update(); });
    if(next) next.addEventListener('click', () => { index = Math.min(maxIndex(), index + 1); update(); });

    window.addEventListener('resize', update);
    update();
  });
}

setupCarousel('.carousel');