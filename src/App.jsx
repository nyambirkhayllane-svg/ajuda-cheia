import { useEffect, useMemo, useState } from 'react'
import './App.css'

const initialRequests = [
  { id: 'SOS-1042', name: 'Celina M.', bairro: 'Magoanine C', distance: '1,2 km', people: 5, needs: ['Água', 'Abrigo'], details: 'Casa alagada. Estamos com duas crianças e uma pessoa idosa.', time: 'há 8 min', urgent: true, supporters: 1 },
  { id: 'SOS-1039', name: 'Abdul S.', bairro: 'Mafalala', distance: '2,8 km', people: 3, needs: ['Medicamentos'], details: 'Precisamos de insulina e transporte para o centro de saúde.', time: 'há 22 min', urgent: true, supporters: 0 },
  { id: 'SOS-1031', name: 'Família Cossa', bairro: 'Chamanculo', distance: '4,1 km', people: 7, needs: ['Alimentos', 'Roupa'], details: 'Já estamos em segurança. Precisamos de mantimentos para hoje.', time: 'há 1 h', urgent: false, supporters: 2 },
]

const initialPeople = [
  { id: 1, name: 'Amélia José', age: 64, from: 'Magoanine C', now: 'Escola Primária 25 de Junho', status: 'Está segura', time: 'Atualizado há 12 min', initials: 'AJ' },
  { id: 2, name: 'Tomás Bila', age: 11, from: 'Mafalala', now: 'Centro de Saúde de Chamanculo', status: 'Acompanhado', time: 'Atualizado há 35 min', initials: 'TB' },
  { id: 3, name: 'Ernesto Muianga', age: 42, from: 'Hulene', now: 'Pavilhão da Maxaquene', status: 'Está seguro', time: 'Atualizado há 1 h', initials: 'EM' },
]

const needsOptions = ['Água', 'Alimentos', 'Abrigo', 'Medicamentos', 'Resgate', 'Roupa']

const PHONE_PREFIX = '+258 '
const PHONE_DIGITS_LEN = 9
const PHONE_ERROR = 'O número deve seguir o formato +258 8X XXXXXXX'
const isValidPhoneDigits = digits => /^8\d{8}$/.test(digits)
const formatPhone = digits => `${PHONE_PREFIX}${digits.slice(0, 2)} ${digits.slice(2)}`.trim()

function getRequestStatus(request) {
  if (request.supporters > 0) return { key: 'progress', label: 'Em curso' }
  if (request.urgent) return { key: 'urgent', label: 'Urgente' }
  return { key: 'safe', label: 'Em segurança' }
}

function PhoneField({ id, label, digits, onChange, error, onBlur }) {
  return <label htmlFor={id}>{label}
    <div className={`phone-input${error ? ' has-error' : ''}`}>
      <span className="phone-prefix">{PHONE_PREFIX.trim()}</span>
      <input
        id={id}
        required
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="821234567"
        value={digits}
        onChange={e => onChange(e.target.value.replace(/\D/g, '').slice(0, PHONE_DIGITS_LEN))}
        onBlur={onBlur}
      />
    </div>
    {error && <small className="field-error">{error}</small>}
  </label>
}

function Icon({ name, size = 20 }) {
  const paths = {
    home: <><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5M9 21v-7h6v7"/></>,
    alert: <><path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4M12 16.5h.01"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>,
    wifi: <><path d="M5 12.6a10 10 0 0 1 14 0M1.5 9a15 15 0 0 1 21 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <path d="m9 18 6-6-6-6"/>,
    back: <path d="m15 18-6-6 6-6"/>,
    share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></>,
    close: <path d="M18 6 6 18M6 6l12 12"/>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue]
}

const NAV_ITEMS = [['home','Início','home'], ['sos','Pedir ajuda','alert'], ['familia','Reencontro','users'], ['ajudar','Ajudar','heart']]

function Header({ online, view, setView }) {
  return <header className="topbar">
    <div className="brand-mark"><span>AC</span></div>
    <div className="brand-copy"><strong>AjudaCheia</strong><small>Maputo, Moçambique</small></div>
    <nav className="top-nav" aria-label="Navegação principal">
      {NAV_ITEMS.map(([id,label]) => <button key={id} className={view === id ? 'active' : ''} onClick={() => setView(id)}>{label}</button>)}
    </nav>
    <div className={`network ${online ? '' : 'offline'}`}><span></span>{online ? 'Rede disponível' : 'Modo offline'}</div>
  </header>
}

function Nav({ view, setView }) {
  return <nav className="bottom-nav" aria-label="Navegação principal">
    {NAV_ITEMS.map(([id,label,icon]) => <button key={id} className={view === id ? 'active' : ''} onClick={() => setView(id)}><Icon name={icon}/><span>{label}</span></button>)}
  </nav>
}

function Home({ setView, requests, people }) {
  const urgent = requests.filter(r => getRequestStatus(r).key === 'urgent').length
  return <main className="page home-page">
    <section className="welcome">
      <div><p className="eyebrow">RESPOSTA COMUNITÁRIA</p><h1>Juntos, ninguém<br/>fica para trás.</h1><p>Peça ajuda, encontre familiares e apoie quem mais precisa durante as cheias.</p></div>
    </section>

    <section className="emergency-banner">
      <div className="emergency-icon"><Icon name="alert" size={25}/></div>
      <div><strong>Precisa de ajuda agora?</strong><span>Registe o seu pedido. Funciona mesmo sem internet.</span></div>
      <button onClick={() => setView('sos')}>PEDIR SOS <Icon name="arrow" size={17}/></button>
    </section>

    <section className="quick-grid">
      <button className="quick-card family" onClick={() => setView('familia')}><span className="quick-icon"><Icon name="users" size={27}/></span><span><strong>Encontrar família</strong><small>Procure pessoas em segurança</small></span><Icon name="arrow"/></button>
      <button className="quick-card help" onClick={() => setView('ajudar')}><span className="quick-icon"><Icon name="heart" size={27}/></span><span><strong>Quero ajudar</strong><small>Veja pedidos perto de si</small></span><Icon name="arrow"/></button>
    </section>

    <section className="status-section">
      <div className="section-heading"><div><p className="eyebrow">SITUAÇÃO AGORA</p><h2>A comunidade em movimento</h2></div><button onClick={() => setView('ajudar')}>Ver todos <Icon name="arrow" size={16}/></button></div>
      <div className="stats">
        <div><span className="stat-icon red"><Icon name="alert"/></span><strong>{urgent}</strong><small>Pedidos urgentes</small></div>
        <div><span className="stat-icon teal"><Icon name="users"/></span><strong>{people.length}</strong><small>Pessoas localizadas</small></div>
        <div><span className="stat-icon orange"><Icon name="heart"/></span><strong>{requests.reduce((n,r) => n+r.supporters, 0)}</strong><small>Ajudas confirmadas</small></div>
      </div>
    </section>

    <section className="nearby-section">
      <div className="section-heading"><div><p className="eyebrow">PERTO DE SI</p><h2>Pedidos recentes</h2></div><span className="mini-location"><Icon name="pin" size={15}/> Maputo</span></div>
      <div className="request-list compact">
        {requests.slice(0,2).map(request => <RequestCard key={request.id} request={request} onHelp={() => setView('ajudar')}/>) }
      </div>
    </section>
  </main>
}

function SOSForm({ onSubmit, setView }) {
  const [step, setStep] = useState('form')
  const [protocol, setProtocol] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', bairro: '', people: '1', needs: [], details: '', urgent: true })
  const [phoneError, setPhoneError] = useState('')
  const toggleNeed = need => setForm(f => ({...f, needs: f.needs.includes(need) ? f.needs.filter(n => n !== need) : [...f.needs, need]}))
  const validatePhone = () => {
    const valid = isValidPhoneDigits(form.phone)
    setPhoneError(valid ? '' : PHONE_ERROR)
    return valid
  }
  const submit = e => {
    e.preventDefault()
    if (!validatePhone()) return
    const id = `SOS-${String(Date.now()).slice(-4)}`
    onSubmit({...form, phone: formatPhone(form.phone), id, people: Number(form.people), distance: 'Perto de si', time: 'agora', supporters: 0})
    setProtocol(id); setStep('done')
  }
  if (step === 'done') return <main className="page form-page success-page"><div className="success-card"><span className="success-check"><Icon name="check" size={34}/></span><p className="eyebrow">PEDIDO REGISTADO</p><h1>O seu SOS foi recebido.</h1><p>A comunidade já consegue ver o pedido. Guardámos também uma cópia neste aparelho.</p><div className="protocol"><span>Número do pedido</span><strong>{protocol}</strong></div><div className="success-note"><Icon name="phone"/><span>Se estiver em perigo imediato, ligue para <strong>112</strong>.</span></div><button className="primary-btn" onClick={() => setView('home')}>Voltar ao início</button></div></main>
  return <main className="page form-page">
    <div className="page-intro danger"><span className="intro-icon"><Icon name="alert" size={29}/></span><div><p className="eyebrow">PEDIR AJUDA</p><h1>Conte-nos o que precisa.</h1><p>Leva menos de 2 minutos. Os campos com * são obrigatórios.</p></div></div>
    <form className="main-form" onSubmit={submit}>
      <div className="form-section"><span className="step-number">1</span><div className="form-content"><h2>Onde e com quem?</h2><p>Estes dados ajudam a comunidade a chegar até si.</p>
        <div className="two-cols"><label>Seu nome *<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="Ex.: Maria Cossa"/></label><PhoneField id="sos-phone" label="Telefone para contacto *" digits={form.phone} onChange={digits => setForm({...form,phone:digits})} error={phoneError} onBlur={validatePhone}/></div>
        <div className="two-cols"><label>Bairro ou local *<div className="input-icon"><Icon name="pin" size={18}/><input required value={form.bairro} onChange={e => setForm({...form,bairro:e.target.value})} placeholder="Ex.: Magoanine C"/></div></label><label>Número de pessoas *<input required type="number" min="1" max="99" value={form.people} onChange={e => setForm({...form,people:e.target.value})}/></label></div>
      </div></div>
      <div className="form-section"><span className="step-number">2</span><div className="form-content"><h2>De que ajuda precisa? *</h2><p>Pode escolher mais de uma opção.</p><div className="need-grid">{needsOptions.map(need => <button type="button" key={need} className={form.needs.includes(need) ? 'selected' : ''} onClick={() => toggleNeed(need)}><span>{form.needs.includes(need) && <Icon name="check" size={15}/>}</span>{need}</button>)}</div><label>Explique brevemente<textarea value={form.details} onChange={e => setForm({...form,details:e.target.value})} placeholder="Há crianças, idosos ou alguma condição de saúde?" maxLength="240"/><small>{form.details.length}/240</small></label></div></div>
      <div className="form-section"><span className="step-number">3</span><div className="form-content"><h2>Qual é a urgência?</h2><div className="urgency-options"><label className={form.urgent ? 'selected urgent' : ''}><input type="radio" checked={form.urgent} onChange={() => setForm({...form,urgent:true})}/><span></span><div><strong>Urgente</strong><small>Há risco para pessoas ou saúde</small></div></label><label className={!form.urgent ? 'selected' : ''}><input type="radio" checked={!form.urgent} onChange={() => setForm({...form,urgent:false})}/><span></span><div><strong>Não urgente</strong><small>Estou em segurança por enquanto</small></div></label></div></div></div>
      <div className="offline-note"><Icon name="wifi"/><span><strong>Sem internet?</strong> Não se preocupe. O pedido fica guardado e será enviado quando a ligação voltar.</span></div>
      <button className="primary-btn danger-btn" disabled={!form.needs.length}>ENVIAR PEDIDO DE SOS <Icon name="arrow"/></button>
    </form>
  </main>
}

function RequestCard({ request, onHelp }) {
  const status = getRequestStatus(request)
  return <article className={`request-card is-${status.key}`}>
    <div className="request-top"><span className={`status-badge status-${status.key}`}>{status.label.toUpperCase()}</span><span>{request.time}</span></div>
    <h3>{request.name}</h3><p className="request-location"><Icon name="pin" size={15}/>{request.bairro} <i>•</i> {request.distance}</p>
    <div className="need-tags">{request.needs.map(n => <span key={n}>{n}</span>)}</div>
    <p className="request-detail">{request.details}</p>
    <div className="request-bottom"><span><Icon name="users" size={17}/>{request.people} pessoas</span><button onClick={() => onHelp(request)}>Posso ajudar <Icon name="arrow" size={16}/></button></div>
  </article>
}

function HelpPage({ requests, onOffer }) {
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState(null)
  const [sent, setSent] = useState(false)
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const filters = ['Todos','Urgentes','Água','Alimentos','Abrigo','Medicamentos']
  const shown = useMemo(() => requests.filter(r => filter === 'Todos' || (filter === 'Urgentes' ? r.urgent : r.needs.includes(filter))), [requests, filter])
  const openModal = request => { setSelected(request); setSent(false); setPhone(''); setPhoneError('') }
  const closeModal = () => { setSelected(null); setSent(false) }
  const validatePhone = () => {
    const valid = isValidPhoneDigits(phone)
    setPhoneError(valid ? '' : PHONE_ERROR)
    return valid
  }
  const offer = e => { e.preventDefault(); if (!validatePhone()) return; onOffer(selected.id); setSent(true) }
  return <main className="page list-page">
    <div className="page-intro"><span className="intro-icon warm"><Icon name="heart" size={29}/></span><div><p className="eyebrow">REDE DE APOIO</p><h1>Ajude quem está perto.</h1><p>Escolha um pedido e combine a entrega diretamente com a família.</p></div></div>
    <div className="filter-row" role="group" aria-label="Filtrar pedidos">{filters.map(f => <button className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div>
    <div className="results-title"><strong>{shown.length} pedidos encontrados</strong><span><Icon name="pin" size={15}/> Ordenados por proximidade</span></div>
    <div className="request-list">{shown.map(r => <RequestCard request={r} key={r.id} onHelp={openModal}/>)}</div>
    {selected && <div className="modal-backdrop" onMouseDown={closeModal}><section className="modal" onMouseDown={e => e.stopPropagation()} aria-modal="true" role="dialog"><button className="modal-close" onClick={closeModal} aria-label="Fechar"><Icon name="close"/></button>{sent ? <div className="modal-success"><span className="success-check"><Icon name="check" size={30}/></span><h2>Ajuda confirmada!</h2><p>A família saberá que alguém está a caminho. Obrigado por fazer parte desta rede.</p><button className="primary-btn" onClick={closeModal}>Concluir</button></div> : <form onSubmit={offer}><p className="eyebrow">CONFIRMAR APOIO</p><h2>Vai ajudar {selected.name}?</h2><p>Deixe um contacto para combinarem a entrega com segurança.</p><label>Seu nome *<input required placeholder="Nome completo"/></label><PhoneField id="help-phone" label="Telefone *" digits={phone} onChange={setPhone} error={phoneError} onBlur={validatePhone}/><label>Como pode ajudar? *<select required defaultValue=""><option value="" disabled>Escolher uma opção</option>{selected.needs.map(n => <option key={n}>{n}</option>)}<option>Transporte</option></select></label><button className="primary-btn">CONFIRMAR A MINHA AJUDA</button></form>}</section></div>}
  </main>
}

function FamilyPage({ people, addPerson }) {
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [contact, setContact] = useState(null)
  const matches = people.filter(p => `${p.name} ${p.from} ${p.now}`.toLowerCase().includes(query.toLowerCase()))
  const submit = e => { e.preventDefault(); const data = new FormData(e.currentTarget); addPerson({ id: Date.now(), name: data.get('name'), age: Number(data.get('age')), from: data.get('from'), now: 'Localização por confirmar', status: 'À procura', time: 'Registado agora', initials: data.get('name').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase() }); setShowForm(false) }
  return <main className="page family-page">
    <div className="page-intro teal"><span className="intro-icon"><Icon name="users" size={29}/></span><div><p className="eyebrow">REENCONTRO</p><h1>Procure quem lhe faz falta.</h1><p>Consulte os registos comunitários de pessoas localizadas.</p></div></div>
    <section className="search-panel"><label htmlFor="person-search">Nome, bairro ou abrigo</label><div className="search-box"><Icon name="search"/><input id="person-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex.: Amélia José ou Magoanine"/><button>Procurar</button></div><span>Também pode pesquisar pelo local onde a pessoa foi vista pela última vez.</span></section>
    <div className="family-actions"><div><strong>Não encontrou a pessoa?</strong><span>Registe os dados para a comunidade ajudar.</span></div><button onClick={() => setShowForm(!showForm)}>+ Registar pessoa desaparecida</button></div>
    {showForm && <form className="inline-form" onSubmit={submit}><div><label>Nome completo *<input name="name" required/></label><label>Idade *<input name="age" type="number" min="0" required/></label><label>Último local visto *<input name="from" required/></label></div><button className="primary-btn">Publicar procura</button></form>}
    <div className="results-title"><strong>{matches.length} pessoas encontradas</strong><span>Dados atualizados pela comunidade</span></div>
    <div className="people-list">{matches.map(person => <article className="person-card" key={person.id}><span className="avatar">{person.initials}</span><div className="person-info"><div><h3>{person.name}</h3><span>{person.age} anos</span></div><p><Icon name="pin" size={15}/><span>Visto em <strong>{person.from}</strong><br/>Agora em <strong>{person.now}</strong></span></p><small>{person.time}</small></div><div className="person-status"><span><i></i>{person.status}</span><button onClick={() => setContact(person)}>É a minha família <Icon name="arrow" size={16}/></button></div></article>)}</div>
    {!matches.length && <div className="empty-state"><Icon name="search" size={32}/><h3>Nenhum resultado</h3><p>Tente outro nome ou registe a pessoa para iniciar a procura.</p></div>}
    {contact && <div className="modal-backdrop" onMouseDown={() => setContact(null)}><section className="modal contact-modal" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={() => setContact(null)}><Icon name="close"/></button><span className="success-check"><Icon name="users" size={28}/></span><h2>Boa notícia.</h2><p><strong>{contact.name}</strong> foi registado em <strong>{contact.now}</strong>. Leve um documento de identificação ao local.</p><a className="primary-btn" href="tel:112"><Icon name="phone"/> Ligar para o ponto de apoio</a></section></div>}
  </main>
}

function App() {
  const [view, setViewState] = useState('home')
  const [, setViewHistory] = useState([])
  const [online, setOnline] = useState(navigator.onLine)
  const [requests, setRequests] = useStoredState('ajudacheia-requests', initialRequests)
  const [people, setPeople] = useStoredState('ajudacheia-people', initialPeople)
  const navigate = next => { setViewHistory(h => [...h, view]); setViewState(next) }
  const goBack = () => setViewHistory(h => {
    const prev = h.length ? h[h.length - 1] : 'home'
    setViewState(prev)
    return h.length ? h.slice(0, -1) : h
  })
  useEffect(() => {
    const up = () => setOnline(true), down = () => setOnline(false)
    window.addEventListener('online', up); window.addEventListener('offline', down)
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down) }
  }, [])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [view])
  const addRequest = request => setRequests(r => [request, ...r])
  const offerHelp = id => setRequests(list => list.map(r => r.id === id ? {...r, supporters: r.supporters + 1} : r))
  return <div className="app-shell">
    <Header online={online} view={view} setView={navigate}/>
    {view !== 'home' && <div className="page back-row"><button className="back-btn" onClick={goBack}><Icon name="back" size={18}/>Voltar</button></div>}
    {view === 'home' && <Home setView={navigate} requests={requests} people={people}/>}
    {view === 'sos' && <SOSForm onSubmit={addRequest} setView={navigate}/>}
    {view === 'familia' && <FamilyPage people={people} addPerson={p => setPeople(list => [p,...list])}/>}
    {view === 'ajudar' && <HelpPage requests={requests} onOffer={offerHelp}/>}
    <footer><div className="footer-brand"><div className="brand-mark"><span>AC</span></div><div><strong>AjudaCheia</strong><small>Comunidade que cuida</small></div></div><p>Informação partilhada pela comunidade. Em caso de emergência, ligue <a href="tel:112">112</a>.</p><span>Feito com cuidado em Moçambique <b>♥</b></span></footer>
    <Nav view={view} setView={navigate}/>
  </div>
}

export default App
