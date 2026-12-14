'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight, Check, CheckCircle2, Clock3,
  CreditCard, History, Info, LayoutDashboard, Leaf, LockKeyhole, MapPin, Minus,
  Plus, Search, ShieldCheck, ShoppingBag, Sparkles, Ticket, Trash2, Utensils,
  WalletCards, X
} from 'lucide-react'

type Session = 'Breakfast' | 'Lunch' | 'Supper'
type Section = 'Student Cafeteria' | 'Premium Dining'
type Status = 'Paid' | 'Preparing' | 'Ready' | 'Collected' | 'Cancelled'
type Meal = {
  id: string
  name: string
  description: string
  price: number
  category: string
  section: Section
  sessions: Session[]
  image: string
  vegetarian?: boolean
  available: boolean
}
type CartItem = Meal & { quantity: number }
type Order = {
  id: string
  code: string
  name: string
  phone: string
  session: Session
  pickup: string
  total: number
  items: CartItem[]
  paymentMethod: 'Demo wallet' | 'M-Pesa simulation'
  status: Status
  createdAt: string
}
type WalletEntry = {
  id: string
  title: string
  amount: number
  kind: 'credit' | 'debit' | 'note'
  createdAt: string
}
type View = 'home' | 'orders' | 'wallet' | 'management'

const STORAGE_KEY = 'must-cafeteria-demo-v3'
const INITIAL_WALLET = 500

const foodImages = {
  pilau: 'https://commons.wikimedia.org/wiki/Special:FilePath/Food_Kenya_Pilau.jpg?width=1100',
  githeri: 'https://commons.wikimedia.org/wiki/Special:FilePath/Githeri_Meal.jpg?width=1100',
  chapati: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chapati-1.jpg?width=1100',
  chapatiDinner: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chapati_dinner.JPG?width=1100',
  mandazi: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Bowl_of_mandazi.jpg',
  ugaliPlate: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Ugali%2C_Maini_and_Sukuma_managu.jpg',
  chai: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Kenyan_Chai.jpg?width=1100',
}

const SEED_MENU: Meal[] = [
  { id: 'tea', name: 'Kenyan tea', description: 'Freshly brewed tea served hot.', price: 15, category: 'Breakfast', section: 'Student Cafeteria', sessions: ['Breakfast'], image: foodImages.chai, vegetarian: true, available: true },
  { id: 'mandazi', name: 'Mandazi', description: 'Soft, lightly sweet breakfast pastry.', price: 15, category: 'Breakfast', section: 'Student Cafeteria', sessions: ['Breakfast'], image: foodImages.mandazi, vegetarian: true, available: true },
  { id: 'chapati-breakfast', name: 'Chapati', description: 'Freshly prepared Kenyan flatbread.', price: 20, category: 'Breakfast', section: 'Student Cafeteria', sessions: ['Breakfast'], image: foodImages.chapati, vegetarian: true, available: true },
  { id: 'boiled-egg', name: 'Boiled egg', description: 'One boiled egg.', price: 25, category: 'Breakfast', section: 'Student Cafeteria', sessions: ['Breakfast'], image: foodImages.chapatiDinner, available: true },
  { id: 'porridge', name: 'Porridge', description: 'Warm breakfast porridge.', price: 20, category: 'Breakfast', section: 'Student Cafeteria', sessions: ['Breakfast'], image: foodImages.githeri, vegetarian: true, available: true },
  { id: 'ugali', name: 'Ugali', description: 'Traditional maize meal portion.', price: 20, category: 'Staples', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.ugaliPlate, vegetarian: true, available: true },
  { id: 'rice', name: 'Steamed rice', description: 'Fluffy steamed rice.', price: 30, category: 'Staples', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.pilau, vegetarian: true, available: true },
  { id: 'githeri', name: 'Githeri', description: 'Maize and beans, seasoned and cooked together.', price: 45, category: 'Student plates', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.githeri, vegetarian: true, available: true },
  { id: 'beans', name: 'Beans stew', description: 'Beans simmered in a tomato and onion sauce.', price: 25, category: 'Stews', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.githeri, vegetarian: true, available: true },
  { id: 'ndengu', name: 'Ndengu stew', description: 'Green grams in a homestyle stew.', price: 30, category: 'Stews', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.githeri, vegetarian: true, available: true },
  { id: 'sukuma', name: 'Sukuma wiki', description: 'Seasonal greens, freshly cooked.', price: 15, category: 'Vegetables', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.ugaliPlate, vegetarian: true, available: true },
  { id: 'chapati-beans', name: 'Chapati + beans', description: 'Two chapatis served with beans stew.', price: 55, category: 'Student plates', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.chapatiDinner, vegetarian: true, available: true },
  { id: 'rice-beans', name: 'Rice + beans', description: 'Steamed rice with beans stew.', price: 55, category: 'Student plates', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.githeri, vegetarian: true, available: true },
  { id: 'ugali-sukuma', name: 'Ugali + sukuma', description: 'Ugali served with seasonal greens.', price: 40, category: 'Student plates', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.chapatiDinner, vegetarian: true, available: true },
  { id: 'ugali-beef', name: 'Ugali + beef stew', description: 'Ugali served with beef stew.', price: 95, category: 'Student plates', section: 'Student Cafeteria', sessions: ['Lunch', 'Supper'], image: foodImages.ugaliPlate, available: true },
  { id: 'pilau', name: 'Chicken pilau', description: 'Kenyan spiced rice with chicken.', price: 140, category: 'Premium plates', section: 'Premium Dining', sessions: ['Lunch', 'Supper'], image: foodImages.pilau, available: true },
  { id: 'beef-rice', name: 'Beef stew + rice', description: 'Beef stew served with steamed rice.', price: 150, category: 'Premium plates', section: 'Premium Dining', sessions: ['Lunch', 'Supper'], image: foodImages.chapatiDinner, available: true },
  { id: 'chicken-rice', name: 'Chicken + rice', description: 'Chicken portion with rice and vegetables.', price: 170, category: 'Premium plates', section: 'Premium Dining', sessions: ['Lunch', 'Supper'], image: foodImages.pilau, available: true },
  { id: 'fish-ugali', name: 'Fish + ugali', description: 'Fish served with ugali and greens.', price: 190, category: 'Premium plates', section: 'Premium Dining', sessions: ['Lunch', 'Supper'], image: foodImages.chapatiDinner, available: true },
  { id: 'pilau-beans-chapati', name: 'Pilau, beans + chapati', description: 'A filling mixed plate with Kenyan favourites.', price: 160, category: 'Premium plates', section: 'Premium Dining', sessions: ['Lunch', 'Supper'], image: foodImages.pilau, available: true },
  { id: 'premium-breakfast', name: 'Full breakfast plate', description: 'Breakfast selection with chapati and accompaniments.', price: 130, category: 'Breakfast', section: 'Premium Dining', sessions: ['Breakfast'], image: foodImages.chapatiDinner, available: true },
  { id: 'premium-tea', name: 'Tea + mandazi', description: 'Tea served with a mandazi.', price: 40, category: 'Breakfast', section: 'Premium Dining', sessions: ['Breakfast'], image: foodImages.chapati, available: true },
]

const sessions: Session[] = ['Breakfast', 'Lunch', 'Supper']
const windows: Record<Session, string> = {
  Breakfast: '7:00 AM – 10:00 AM',
  Lunch: '12:00 PM – 2:00 PM',
  Supper: '6:00 PM – 8:00 PM',
}
const currency = (amount: number) => 'KES ' + amount.toLocaleString('en-KE')
const shortDate = (value: string) => new Intl.DateTimeFormat('en-KE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(value))
const newId = () => Math.random().toString(36).slice(2, 10)

function FoodPhoto({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="food-fallback"><Utensils size={25} /><span>Meal photo</span></div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}

function statusLabel(status: Status) {
  if (status === 'Paid') return 'Payment confirmed'
  if (status === 'Preparing') return 'Being prepared'
  if (status === 'Ready') return 'Ready for collection'
  if (status === 'Collected') return 'Collected'
  return 'Cancelled'
}

export default function Home() {
  const [view, setView] = useState<View>('home')
  const [session, setSession] = useState<Session>('Lunch')
  const [section, setSection] = useState<Section>('Student Cafeteria')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [meals, setMeals] = useState<Meal[]>(SEED_MENU)
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [walletBalance, setWalletBalance] = useState(INITIAL_WALLET)
  const [transactions, setTransactions] = useState<WalletEntry[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'mpesa'>('wallet')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [pickup, setPickup] = useState('Main Cafeteria Counter (demo)')
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const [notice, setNotice] = useState('')
  const [trackCode, setTrackCode] = useState('')
  const [topUpAmount, setTopUpAmount] = useState(250)
  const [newMealName, setNewMealName] = useState('')
  const [newMealPrice, setNewMealPrice] = useState('50')
  const [newMealSection, setNewMealSection] = useState<Section>('Student Cafeteria')

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw)
        if (Array.isArray(saved.meals)) setMeals(saved.meals)
        if (Array.isArray(saved.orders)) setOrders(saved.orders)
        if (Array.isArray(saved.transactions)) setTransactions(saved.transactions)
        if (Array.isArray(saved.cart)) setCart(saved.cart)
        if (Number.isFinite(saved.walletBalance)) setWalletBalance(saved.walletBalance)
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY)
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ meals, orders, transactions, cart, walletBalance }))
  }, [hydrated, meals, orders, transactions, cart, walletBalance])

  const visibleMeals = useMemo(() => {
    return meals.filter((meal) =>
      meal.section === section &&
      meal.sessions.includes(session) &&
      (category === 'All' || meal.category === category) &&
      (meal.name + ' ' + meal.description).toLowerCase().includes(search.trim().toLowerCase())
    )
  }, [meals, section, session, category, search])

  const categories = ['All', ...Array.from(new Set(meals.filter((meal) => meal.section === section && meal.sessions.includes(session)).map((meal) => meal.category)))]
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const activeOrders = orders.filter((order) => order.status !== 'Collected' && order.status !== 'Cancelled')
  const completedOrders = orders.filter((order) => order.status === 'Collected')
  const revenue = orders.filter((order) => order.status !== 'Cancelled').reduce((sum, order) => sum + order.total, 0)
  const trackedOrder = orders.find((order) => order.code.toLowerCase() === trackCode.trim().toLowerCase())

  function navigate(next: View) {
    setView(next)
    setNotice('')
    if (next === 'home') setTimeout(() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }

  function addToCart(meal: Meal) {
    if (!meal.available) return
    setCart((current) => current.some((item) => item.id === meal.id)
      ? current.map((item) => item.id === meal.id ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item)
      : [...current, { ...meal, quantity: 1 }])
    setNotice(meal.name + ' added to your cart.')
  }

  function changeQuantity(id: string, amount: number) {
    setCart((current) => current.map((item) => item.id === id
      ? { ...item, quantity: Math.max(0, Math.min(item.quantity + amount, 10)) }
      : item).filter((item) => item.quantity > 0))
  }

  function addDemoFunds(amount: number) {
    if (amount <= 0 || !Number.isFinite(amount)) return
    setWalletBalance((current) => current + amount)
    setTransactions((current) => [{ id: newId(), title: 'Demo wallet top-up', amount, kind: 'credit', createdAt: new Date().toISOString() }, ...current])
    setNotice(currency(amount) + ' demo credits added. No money was charged.')
  }

  function placeOrder() {
    if (!cart.length) { setCheckoutError('Your cart is empty.'); return }
    if (!customerName.trim()) { setCheckoutError('Enter the name for this order.'); return }
    if (!privacyAccepted) { setCheckoutError('Please acknowledge the demo privacy notice before continuing.'); return }
    if (cart.some((item) => !meals.find((meal) => meal.id === item.id)?.available)) { setCheckoutError('One or more meals are no longer available. Refresh your cart.'); return }
    if (paymentMethod === 'wallet' && walletBalance < cartTotal) { setCheckoutError('Your demo wallet balance is too low. Add demo credits in Wallet.'); return }

    const code = 'MUST-' + Math.floor(1000 + Math.random() * 9000)
    const now = new Date().toISOString()
    const order: Order = {
      id: newId(),
      code,
      name: customerName.trim(),
      phone: phone.trim(),
      session,
      pickup,
      total: cartTotal,
      items: cart.map((item) => ({ ...item })),
      paymentMethod: paymentMethod === 'wallet' ? 'Demo wallet' : 'M-Pesa simulation',
      status: 'Paid',
      createdAt: now,
    }

    if (paymentMethod === 'wallet') {
      setWalletBalance((current) => current - cartTotal)
      setTransactions((current) => [{ id: newId(), title: 'Order payment · ' + code, amount: -cartTotal, kind: 'debit', createdAt: now }, ...current])
    } else {
      setTransactions((current) => [{ id: newId(), title: 'M-Pesa demo payment · ' + code, amount: -cartTotal, kind: 'note', createdAt: now }, ...current])
    }

    setOrders((current) => [order, ...current])
    setCart([])
    setCheckoutOpen(false)
    setCheckoutError('')
    setPrivacyAccepted(false)
    setTrackCode(code)
    setNotice('Demo order ' + code + ' created. No real payment was processed.')
    setView('orders')
  }

  function updateOrder(id: string, status: Status) {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order))
    setNotice('Order status updated in this browser demo.')
  }

  function updateMeal(id: string, changes: Partial<Meal>) {
    setMeals((current) => current.map((meal) => meal.id === id ? { ...meal, ...changes } : meal))
    setCart((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item))
  }

  function createMeal() {
    const price = Number(newMealPrice)
    if (!newMealName.trim() || !Number.isFinite(price) || price <= 0) {
      setNotice('Enter a meal name and a price greater than zero.')
      return
    }
    const meal: Meal = {
      id: 'custom-' + newId(),
      name: newMealName.trim(),
      description: 'New demo menu item. Confirm description and price with Catering Services.',
      price,
      category: 'New items',
      section: newMealSection,
      sessions: [session],
      image: foodImages.chapatiDinner,
      available: true,
    }
    setMeals((current) => [meal, ...current])
    setNewMealName('')
    setNotice('Menu item added to the local demo menu.')
  }

  function resetDemo() {
    const okay = window.confirm('Clear demo orders, wallet activity, menu changes and cart from this browser?')
    if (!okay) return
    setMeals(SEED_MENU)
    setCart([])
    setOrders([])
    setWalletBalance(INITIAL_WALLET)
    setTransactions([])
    setTrackCode('')
    setNotice('Demo data reset. The wallet has returned to its KES 500 test balance.')
  }

  return (
    <div className="app-shell">
      <div className="demo-strip"><span><Sparkles size={14} /> Interactive prototype</span><span>Demo credits only · No live M-Pesa connection</span></div>
      <header className="site-header">
        <div className="header-inner">
          <button className="brand" onClick={() => navigate('home')} aria-label="MUST Cafeteria home">
            <Image src="/must-official-logo.png" alt="Meru University of Science and Technology emblem" width={66} height={66} priority />
            <span><strong>MUST Cafeteria</strong><small>Meru University of Science and Technology</small></span>
          </button>
          <nav className="main-nav" aria-label="Main navigation">
            <button className={view === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Order food</button>
            <button className={view === 'orders' ? 'active' : ''} onClick={() => navigate('orders')}>My orders</button>
            <button className={view === 'wallet' ? 'active' : ''} onClick={() => navigate('wallet')}>Wallet</button>
            <button className={view === 'management' ? 'active' : ''} onClick={() => navigate('management')}>Management</button>
          </nav>
          <div className="header-actions">
            <button className="wallet-chip" onClick={() => navigate('wallet')}><WalletCards size={17} /><span>{currency(walletBalance)}</span></button>
            <button className="cart-action" onClick={() => setCheckoutOpen(true)} aria-label={'Open cart with ' + itemCount + ' items'}><ShoppingBag size={18} /><b>{itemCount}</b></button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {notice && <div className="notice" role="status"><CheckCircle2 size={17} /><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={15} /></button></div>}

        {view === 'home' && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow"><span className="live-dot" /> CAMPUS DINING, SIMPLIFIED</div>
                <h1>Good food.<br /><em>Less queue.</em></h1>
                <p>Browse the menu, place your order before reaching the counter, and collect when it is ready.</p>
                <div className="hero-actions">
                  <button className="button-primary" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>Explore menu <ArrowRight size={17} /></button>
                  <button className="button-secondary" onClick={() => navigate('orders')}>Track an order</button>
                </div>
                <div className="hero-meta"><span><ShieldCheck size={15} /> Private demo experience</span><span><Clock3 size={15} /> Breakfast · Lunch · Supper</span></div>
              </div>
              <div className="hero-photo">
                <FoodPhoto src={foodImages.pilau} alt="Kenyan chicken pilau" />
                <div className="hero-photo-caption"><span>KENYAN CAMPUS FAVOURITES</span><strong>Fresh choices, easier collection.</strong></div>
                <div className="hero-floating"><span className="floating-icon"><Ticket size={17} /></span><span><strong>Order ahead</strong><small>Collect at your selected counter</small></span><ArrowRight size={18} /></div>
              </div>
            </section>

            <section className="service-panel">
              <div><span className="section-kicker">TODAY AT THE CAFETERIA</span><h2>Choose your meal session</h2><p>For demonstration, ordering is enabled throughout the day.</p></div>
              <div className="session-options">
                {sessions.map((item) => <button key={item} className={session === item ? 'session-option selected' : 'session-option'} onClick={() => { setSession(item); setCategory('All') }}><span>{item}</span><small>{windows[item]}</small>{session === item && <Check size={15} />}</button>)}
              </div>
            </section>

            <section id="menu" className="menu-section">
              <div className="section-heading">
                <div><span className="section-kicker">THE MENU</span><h2>Find something good.</h2><p>Menu names and example prices are seeded for the prototype and require Catering Services approval.</p></div>
                <div className="menu-count"><Utensils size={16} /> {visibleMeals.length} items shown</div>
              </div>
              <div className="menu-controls">
                <div className="section-tabs">
                  <button className={section === 'Student Cafeteria' ? 'selected' : ''} onClick={() => { setSection('Student Cafeteria'); setCategory('All') }}>Student cafeteria</button>
                  <button className={section === 'Premium Dining' ? 'selected' : ''} onClick={() => { setSection('Premium Dining'); setCategory('All') }}>Premium dining</button>
                </div>
                <label className="search-field"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search meals" aria-label="Search meals" />{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}</label>
              </div>
              <div className="category-row">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
              <div className="meal-grid">
                {visibleMeals.map((meal) => (
                  <article className={'meal-card' + (meal.available ? '' : ' unavailable')} key={meal.id}>
                    <div className="meal-photo"><FoodPhoto src={meal.image} alt={meal.name} /><span className="meal-category">{meal.category}</span>{meal.vegetarian && <span className="veg-tag"><Leaf size={12} /> Veg</span>}</div>
                    <div className="meal-info"><div className="meal-name-row"><h3>{meal.name}</h3><strong>{currency(meal.price)}</strong></div><p>{meal.description}</p><button className="add-meal" disabled={!meal.available} onClick={() => addToCart(meal)}>{meal.available ? <><Plus size={15} /> Add to order</> : 'Currently unavailable'}</button></div>
                  </article>
                ))}
              </div>
              {!visibleMeals.length && <div className="empty-state"><Search size={24} /><h3>No meals match that search.</h3><p>Try another keyword or category.</p></div>}
              <p className="price-note"><Info size={14} /> All prices shown are illustrative demo values, not confirmed university cafeteria prices.</p>
            </section>
          </>
        )}

        {view === 'orders' && (
          <section className="page-view">
            <div className="page-heading"><div><span className="section-kicker">YOUR ACTIVITY</span><h1>Orders & collection</h1><p>Track the status of orders created in this browser demo.</p></div><span className="page-icon"><Ticket size={24} /></span></div>
            <div className="track-card">
              <div><h2>Track with an order code</h2><p>Enter the code shown after checkout.</p></div>
              <div className="track-input"><input value={trackCode} onChange={(event) => setTrackCode(event.target.value.toUpperCase())} placeholder="MUST-1234" aria-label="Order code" /><span>{trackedOrder ? <CheckCircle2 size={17} /> : <Search size={17} />}</span></div>
              {trackCode && <div className={trackedOrder ? 'track-result found' : 'track-result'}>{trackedOrder ? <><strong>{trackedOrder.code}</strong><span>{statusLabel(trackedOrder.status)} · {currency(trackedOrder.total)}</span></> : <span>No matching order in this browser demo.</span>}</div>}
            </div>
            <div className="section-heading compact-heading"><div><span className="section-kicker">ORDER HISTORY</span><h2>Your recent orders</h2></div><span className="muted-label">{orders.length} total</span></div>
            {orders.length ? <div className="orders-list">{orders.map((order) => (
              <article className="order-card" key={order.id}>
                <div className="order-card-top"><div><span className="order-code">{order.code}</span><small>{shortDate(order.createdAt)} · {order.session}</small></div><span className={'status-tag status-' + order.status.toLowerCase()}>{statusLabel(order.status)}</span></div>
                <div className="order-lines">{order.items.map((item) => <span key={item.id}>{item.quantity} × {item.name}</span>)}</div>
                <div className="order-card-bottom"><span><MapPin size={14} /> {order.pickup}</span><strong>{currency(order.total)}</strong></div>
                <div className="order-card-foot"><small>Payment: {order.paymentMethod}</small><button onClick={() => setTrackCode(order.code)}>Use tracking code <ArrowRight size={14} /></button></div>
              </article>
            ))}</div> : <div className="empty-state"><ShoppingBag size={25} /><h3>No orders yet</h3><p>Your completed demo checkouts will appear here.</p><button className="button-primary" onClick={() => navigate('home')}>Browse menu <ArrowRight size={15} /></button></div>}
          </section>
        )}

        {view === 'wallet' && (
          <section className="page-view">
            <div className="page-heading"><div><span className="section-kicker">CAMPUS WALLET</span><h1>Your demo wallet</h1><p>Try top-ups and checkout using sample credits stored in this browser.</p></div><span className="page-icon"><WalletCards size={25} /></span></div>
            <div className="wallet-layout">
              <div className="wallet-main-card">
                <div className="wallet-card-head"><span><WalletCards size={18} /> MUST DEMO WALLET</span><span className="demo-pill">TEST CREDITS</span></div>
                <small>Available demo balance</small><strong className="wallet-amount">{currency(walletBalance)}</strong>
                <div className="wallet-card-foot"><span>Browser-only balance</span><span>•••• 2026</span></div>
              </div>
              <div className="topup-card"><span className="section-kicker">ADD DEMO CREDITS</span><h2>Top up your wallet</h2><p>These are simulated credits. No money is collected and they cannot be withdrawn or redeemed.</p><div className="topup-options">{[100, 250, 500, 1000].map((amount) => <button key={amount} className={topUpAmount === amount ? 'selected' : ''} onClick={() => setTopUpAmount(amount)}>{currency(amount)}</button>)}</div><button className="button-primary full-width" onClick={() => addDemoFunds(topUpAmount)}>Add {currency(topUpAmount)} demo credits <ArrowRight size={16} /></button></div>
            </div>
            <div className="ledger-card"><div className="ledger-heading"><div><span className="section-kicker">WALLET ACTIVITY</span><h2>Transaction history</h2></div><History size={20} /></div>
              {transactions.length ? <div className="ledger-list">{transactions.map((entry) => <div className="ledger-row" key={entry.id}><span className={'ledger-icon ' + entry.kind}>{entry.kind === 'credit' ? <Plus size={16} /> : entry.kind === 'debit' ? <Minus size={16} /> : <CreditCard size={16} />}</span><span className="ledger-copy"><strong>{entry.title}</strong><small>{shortDate(entry.createdAt)}</small></span><strong className={entry.kind === 'credit' ? 'positive' : ''}>{entry.kind === 'credit' ? '+' : '−'}{currency(Math.abs(entry.amount))}</strong></div>)}</div> : <div className="ledger-empty">Demo wallet activity will appear here.</div>}
            </div>
            <div className="privacy-mini"><ShieldCheck size={18} /><span><strong>Demo data stays in this browser.</strong> Orders, menu edits, credits and wallet activity are stored locally on this device. Do not enter real payment credentials or sensitive information.</span><button onClick={resetDemo}><Trash2 size={14} /> Reset demo</button></div>
          </section>
        )}

        {view === 'management' && (
          <section className="page-view management-view">
            <div className="page-heading"><div><span className="section-kicker">CAFETERIA OPERATIONS</span><h1>Demo management</h1><p>Manage sample orders, meal availability and illustrative prices.</p></div><span className="page-icon"><LayoutDashboard size={25} /></span></div>
            <div className="prototype-warning"><LockKeyhole size={18} /><span><strong>Prototype controls — not production staff access.</strong> This demo dashboard has no server authentication and changes are stored only in this browser.</span></div>
            <div className="management-stats"><div><span>Open orders</span><strong>{activeOrders.length}</strong></div><div><span>Orders collected</span><strong>{completedOrders.length}</strong></div><div><span>Demo order value</span><strong>{currency(revenue)}</strong></div><div><span>Menu items</span><strong>{meals.length}</strong></div></div>
            <div className="management-card"><div className="management-card-head"><div><span className="section-kicker">ORDER QUEUE</span><h2>Incoming orders</h2></div><span className="live-indicator"><span /> Local demo</span></div>
              {orders.length ? <div className="admin-order-list">{orders.map((order) => (
                <div className="admin-order" key={order.id}>
                  <div className="admin-order-main"><div><strong>{order.code} · {order.name}</strong><small>{shortDate(order.createdAt)} · {order.session} · {order.paymentMethod}</small></div><strong>{currency(order.total)}</strong></div>
                  <p>{order.items.map((item) => item.quantity + ' × ' + item.name).join(' · ')}</p>
                  <div className="admin-order-actions"><span className={'status-tag status-' + order.status.toLowerCase()}>{statusLabel(order.status)}</span>
                    {order.status === 'Paid' && <button onClick={() => updateOrder(order.id, 'Preparing')}>Start preparing</button>}
                    {order.status === 'Preparing' && <button onClick={() => updateOrder(order.id, 'Ready')}>Mark ready</button>}
                    {order.status === 'Ready' && <button onClick={() => updateOrder(order.id, 'Collected')}>Mark collected</button>}
                    {(order.status === 'Paid' || order.status === 'Preparing') && <button className="danger-link" onClick={() => updateOrder(order.id, 'Cancelled')}>Cancel demo order</button>}
                  </div>
                </div>
              ))}</div> : <div className="ledger-empty">No demo orders have been placed yet. Create one from the menu to test the queue.</div>}
            </div>
            <div className="management-card"><div className="management-card-head"><div><span className="section-kicker">MENU CONTROL</span><h2>Menu availability & prices</h2></div><span className="muted-label">Changes save locally</span></div>
              <div className="menu-admin-list">{meals.map((meal) => <div className="menu-admin-row" key={meal.id}><div className="admin-meal-name"><strong>{meal.name}</strong><small>{meal.section} · {meal.sessions.join(', ')}</small></div><label className="admin-price">KES <input type="number" min="1" value={meal.price} onChange={(event) => updateMeal(meal.id, { price: Math.max(1, Number(event.target.value) || 1) })} aria-label={'Price for ' + meal.name} /></label><button className={meal.available ? 'availability-switch on' : 'availability-switch'} onClick={() => updateMeal(meal.id, { available: !meal.available })}>{meal.available ? 'Available' : 'Sold out'}</button></div>)}</div>
            </div>
            <div className="management-card add-menu-card"><div><span className="section-kicker">EXPAND THE MENU</span><h2>Add a demo menu item</h2><p>New items are saved to this browser only.</p></div><div className="add-menu-form"><input value={newMealName} onChange={(event) => setNewMealName(event.target.value)} placeholder="Meal name" aria-label="New meal name" /><input value={newMealPrice} onChange={(event) => setNewMealPrice(event.target.value)} type="number" min="1" placeholder="Price in KES" aria-label="New meal price" /><select value={newMealSection} onChange={(event) => setNewMealSection(event.target.value as Section)}><option>Student Cafeteria</option><option>Premium Dining</option></select><button className="button-primary" onClick={createMeal}><Plus size={15} /> Add item</button></div></div>
            <div className="privacy-mini"><Info size={18} /><span>Menu prices and service areas are demonstration data. Confirm the official menu, prices, stock process and pickup points with MUST Catering Services before any live deployment.</span><button onClick={resetDemo}><Trash2 size={14} /> Reset all demo data</button></div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><Image src="/must-official-logo.png" alt="Meru University of Science and Technology emblem" width={54} height={54} /><span><strong>MUST Cafeteria</strong><small>Meru University of Science and Technology</small></span></div><div className="footer-links"><a href="/terms">Terms & conditions</a><a href="/privacy">Privacy notice</a><a href="https://www.must.ac.ke/" target="_blank" rel="noreferrer">University website <ArrowRight size={13} /></a></div></div>
        <div className="footer-bottom"><span>Student-built demonstration prototype · Not an official university service.</span><span>Illustrative menu, pricing and payment flows.</span></div>
        <div className="image-credits">Food photographs: <a href="https://commons.wikimedia.org/wiki/File:Food_Kenya_Pilau.jpg" target="_blank" rel="noreferrer">Pilau by Cmwaura</a>, <a href="https://commons.wikimedia.org/wiki/File:Chapati_dinner.JPG" target="_blank" rel="noreferrer">chapati dinner by Ndungukamau</a>, and <a href="https://commons.wikimedia.org/wiki/File:Ugali,_Maini_and_Sukuma_managu.jpg" target="_blank" rel="noreferrer">ugali, maini and sukuma by Harmon Mutunga</a> (CC BY-SA 4.0); <a href="https://commons.wikimedia.org/wiki/File:Bowl_of_mandazi.jpg" target="_blank" rel="noreferrer">mandazi photo by Bacardi, uploaded by ChildofMidnight</a> (CC BY 2.0); <a href="https://commons.wikimedia.org/wiki/File:The_Kenyan_Chai.jpg" target="_blank" rel="noreferrer">Kenyan chai by Mikkilynx</a> (CC BY-SA 4.0); <a href="https://commons.wikimedia.org/wiki/File:Githeri_Meal.jpg" target="_blank" rel="noreferrer">githeri by safaritravelplus</a> and <a href="https://commons.wikimedia.org/wiki/File:Chapati-1.jpg" target="_blank" rel="noreferrer">chapati by safaritravelplus</a> (CC0). Photos are illustrative, not images of MUST cafeteria meals. Licences are linked on each source page.</div>
      </footer>

      {itemCount > 0 && !checkoutOpen && <button className="floating-cart" onClick={() => setCheckoutOpen(true)}><span><ShoppingBag size={18} /> {itemCount} items</span><strong>{currency(cartTotal)} <ArrowRight size={17} /></strong></button>}

      {checkoutOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false) }}>
          <aside className="checkout-drawer" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <div className="drawer-heading"><div><span className="section-kicker">YOUR SELECTION</span><h2 id="checkout-title">Review order <small>({itemCount} items)</small></h2></div><button className="icon-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><X size={19} /></button></div>
            {cart.length ? <>
              <div className="drawer-items">{cart.map((item) => <div className="drawer-item" key={item.id}><div className="drawer-thumb"><FoodPhoto src={item.image} alt={item.name} /></div><div className="drawer-meal"><strong>{item.name}</strong><small>{currency(item.price)} each</small><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label={'Remove one ' + item.name}><Minus size={13} /></button><b>{item.quantity}</b><button onClick={() => changeQuantity(item.id, 1)} aria-label={'Add one ' + item.name}><Plus size={13} /></button></div></div><strong>{currency(item.price * item.quantity)}</strong></div>)}</div>
              <div className="drawer-total"><span>Order total</span><strong>{currency(cartTotal)}</strong></div>
              <div className="checkout-fields"><label>Order name<input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Your name" /></label><label>Phone number <span>optional for this demo</span><input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="07XX XXX XXX" inputMode="tel" /></label><label>Collection point<select value={pickup} onChange={(event) => setPickup(event.target.value)}><option>Main Cafeteria Counter (demo)</option><option>Student Cafeteria Counter (demo)</option><option>Premium Dining Counter (demo)</option></select></label></div>
              <div className="payment-title">Choose demo payment method</div>
              <div className="payment-options">
                <button className={paymentMethod === 'wallet' ? 'payment-option selected' : 'payment-option'} onClick={() => setPaymentMethod('wallet')}><span className="payment-icon wallet-icon"><WalletCards size={18} /></span><span><strong>Demo wallet</strong><small>Balance: {currency(walletBalance)}</small></span>{paymentMethod === 'wallet' && <CheckCircle2 size={17} />}</button>
                <button className={paymentMethod === 'mpesa' ? 'payment-option selected' : 'payment-option'} onClick={() => setPaymentMethod('mpesa')}><span className="payment-icon mpesa-icon">M</span><span><strong>M-Pesa simulation</strong><small>Simulates a successful payment only</small></span>{paymentMethod === 'mpesa' && <CheckCircle2 size={17} />}</button>
              </div>
              {paymentMethod === 'wallet' && walletBalance < cartTotal && <div className="inline-warning">Insufficient demo wallet credits. <button onClick={() => { setCheckoutOpen(false); navigate('wallet') }}>Top up wallet</button></div>}
              {paymentMethod === 'mpesa' && <div className="simulation-note"><Info size={15} /> No STK Push is sent. This button only records a successful test transaction in this browser.</div>}
              <label className="consent-check"><input type="checkbox" checked={privacyAccepted} onChange={(event) => setPrivacyAccepted(event.target.checked)} /><span>I understand this is a demonstration. My order details will be saved in this browser only. I have read the <a href="/privacy" target="_blank">privacy notice</a> and <a href="/terms" target="_blank">terms</a>.</span></label>
              {checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}
              <button className="button-primary full-width checkout-submit" onClick={placeOrder}> {paymentMethod === 'wallet' ? 'Pay with demo wallet' : 'Simulate M-Pesa payment'} · {currency(cartTotal)} <ArrowRight size={16} /></button>
              <p className="drawer-disclaimer">No real money is taken. Demo wallet credits have no cash value and cannot be withdrawn.</p>
            </> : <div className="empty-state"><ShoppingBag size={25} /><h3>Your cart is empty</h3><button className="button-primary" onClick={() => { setCheckoutOpen(false); navigate('home') }}>Browse menu</button></div>}
          </aside>
        </div>
      )}
    </div>
  )
}
