import type { Snippet } from '../types'

export const SNIPPETS: Snippet[] = [
  // ─── Layout ───────────────────────────────────────────────────────────────
  {
    name: 'Hero Section',
    category: 'Layout',
    description: 'Full-width hero with gradient background, title, subtitle, and CTA button',
    files: {
      'App.tsx': `export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center px-4">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-block px-3 py-1 mb-6 text-xs font-semibold text-pink-300 bg-pink-300/10 rounded-full border border-pink-300/20">
          New — Version 2.0 is here
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Build faster with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
            beautiful UI
          </span>
        </h1>
        <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
          A modern component library that helps you ship production-ready interfaces in minutes, not days.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-pink-500/30">
            Get started free
          </button>
          <button className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/10">
            View docs →
          </button>
        </div>
        <p className="mt-8 text-sm text-white/30">No credit card required · Free plan available</p>
      </div>
    </div>
  )
}
`,
    },
  },

  {
    name: 'Dashboard Grid',
    category: 'Layout',
    description: 'Responsive dashboard with stat cards — demonstrates multi-file setup',
    files: {
      'App.tsx': `import Card from './Card'

const stats = [
  { label: 'Total Revenue', value: '$48,295', change: '+12.5%', up: true, icon: '💰' },
  { label: 'Active Users', value: '3,842', change: '+8.1%', up: true, icon: '👥' },
  { label: 'New Orders', value: '284', change: '-2.4%', up: false, icon: '🛒' },
  { label: 'Conversion Rate', value: '3.6%', change: '+0.8%', up: true, icon: '📈' },
]

const recentOrders = [
  { id: '#4521', customer: 'Alice Martin', amount: '$129.00', status: 'Paid' },
  { id: '#4520', customer: 'Bob Chen', amount: '$89.50', status: 'Pending' },
  { id: '#4519', customer: 'Carol Davis', amount: '$214.00', status: 'Paid' },
  { id: '#4518', customer: 'Dan Lee', amount: '$54.00', status: 'Failed' },
]

const statusColor: Record<string, string> = {
  Paid: 'bg-emerald-500/10 text-emerald-400',
  Pending: 'bg-yellow-500/10 text-yellow-400',
  Failed: 'bg-red-500/10 text-red-400',
}

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <Card key={s.label} {...s} />
          ))}
        </div>

        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-800">
            <h2 className="text-sm font-semibold text-zinc-200">Recent Orders</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-zinc-500 border-b border-zinc-800">
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                  <td className="px-5 py-3 text-zinc-400 font-mono">{o.id}</td>
                  <td className="px-5 py-3 text-zinc-200">{o.customer}</td>
                  <td className="px-5 py-3 text-zinc-200">{o.amount}</td>
                  <td className="px-5 py-3">
                    <span className={\`px-2 py-0.5 rounded-full text-xs font-medium \${statusColor[o.status]}\`}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
`,
      'Card.tsx': `interface CardProps {
  label: string
  value: string
  change: string
  up: boolean
  icon: string
}

export default function Card({ label, value, change, up, icon }: CardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xl">{icon}</span>
        <span className={\`text-xs font-medium px-2 py-0.5 rounded-full \${up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}\`}>
          {change}
        </span>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-zinc-500">{label}</div>
    </div>
  )
}
`,
    },
  },

  {
    name: 'Sidebar Layout',
    category: 'Layout',
    description: 'App shell with collapsible sidebar and main content area',
    files: {
      'App.tsx': `import { useState } from 'react'

const navItems = [
  { icon: '🏠', label: 'Home', active: true },
  { icon: '📊', label: 'Analytics' },
  { icon: '📁', label: 'Projects' },
  { icon: '👥', label: 'Team' },
  { icon: '⚙️', label: 'Settings' },
]

export default function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('Home')

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={\`flex flex-col border-r border-zinc-800 bg-zinc-900 transition-all duration-300 \${collapsed ? 'w-16' : 'w-56'}\`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-zinc-800">
          {!collapsed && <span className="font-bold text-sm">MyApp</span>}
          <button
            onClick={() => setCollapsed(c => !c)}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors ml-auto"
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {navItems.map(item => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={\`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors \${
                active === item.label
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
              }\`}
            >
              <span className="text-base flex-shrink-0">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex-shrink-0" />
            {!collapsed && (
              <div className="overflow-hidden">
                <div className="text-xs font-medium text-zinc-200 truncate">Jane Doe</div>
                <div className="text-[10px] text-zinc-500 truncate">jane@example.com</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-2xl font-bold text-white mb-2">{active}</h1>
        <p className="text-zinc-500 text-sm">Welcome to the {active} section.</p>
        <div className="mt-8 grid grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 bg-zinc-900 rounded-xl border border-zinc-800 animate-pulse" />
          ))}
        </div>
      </main>
    </div>
  )
}
`,
    },
  },

  // ─── Forms ────────────────────────────────────────────────────────────────
  {
    name: 'Login Form',
    category: 'Forms',
    description: 'Email/password login with client-side validation and loading state',
    files: {
      'App.tsx': `import { useState } from 'react'

interface Errors {
  email?: string
  password?: string
}

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!email) e.email = 'Email is required'
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) e.email = 'Enter a valid email'
    if (!password) e.password = 'Password is required'
    else if (password.length < 8) e.password = 'At least 8 characters'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">✅</div>
          <p className="text-zinc-200 font-semibold">Logged in successfully!</p>
          <button onClick={() => setSuccess(false)} className="mt-4 text-sm text-zinc-500 hover:text-zinc-300">
            Back to form
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-sm text-zinc-500 mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email</label>
            <input
              type="text"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={\`w-full px-3 py-2.5 bg-zinc-900 border rounded-xl text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 transition \${
                errors.email ? 'border-red-500 focus:ring-red-500/30' : 'border-zinc-800 focus:ring-blue-500/30 focus:border-blue-500'
              }\`}
            />
            {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-zinc-400">Password</label>
              <button type="button" className="text-xs text-blue-400 hover:text-blue-300">Forgot?</button>
            </div>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className={\`w-full px-3 py-2.5 bg-zinc-900 border rounded-xl text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 transition \${
                errors.password ? 'border-red-500 focus:ring-red-500/30' : 'border-zinc-800 focus:ring-blue-500/30 focus:border-blue-500'
              }\`}
            />
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors text-sm"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-xs text-zinc-600 mt-6">
          Don't have an account?{' '}
          <button className="text-blue-400 hover:text-blue-300">Sign up</button>
        </p>
      </div>
    </div>
  )
}
`,
    },
  },

  {
    name: 'Contact Form',
    category: 'Forms',
    description: 'Contact form with name, email, subject and message fields',
    files: {
      'App.tsx': `import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
          <h2 className="text-xl font-bold text-white mb-2">Message sent!</h2>
          <p className="text-zinc-500 text-sm">We'll get back to you within 24 hours.</p>
          <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
            className="mt-6 px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors">
            Send another
          </button>
        </div>
      </div>
    )
  }

  const inputCls = 'w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition'

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 to-zinc-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-white mb-1">Get in touch</h1>
        <p className="text-sm text-zinc-500 mb-6">We'd love to hear from you. Fill out the form below.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Name</label>
              <input value={form.name} onChange={set('name')} placeholder="Jane Doe" required className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={set('email')} placeholder="jane@example.com" required className={inputCls} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Subject</label>
            <select value={form.subject} onChange={set('subject')} required className={inputCls}>
              <option value="">Select a topic…</option>
              <option>General inquiry</option>
              <option>Technical support</option>
              <option>Billing</option>
              <option>Partnership</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Message</label>
            <textarea
              value={form.message}
              onChange={set('message')}
              placeholder="Tell us how we can help…"
              required
              rows={5}
              className={inputCls + ' resize-none'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            {loading ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </div>
  )
}
`,
    },
  },

  // ─── Navigation ───────────────────────────────────────────────────────────
  {
    name: 'Navbar',
    category: 'Navigation',
    description: 'Responsive navbar with mobile hamburger menu — multi-file with NavLinks',
    files: {
      'App.tsx': `import { useState } from 'react'
import NavLinks from './NavLinks'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-zinc-950">
      <nav className="bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500" />
              <span className="font-bold text-white text-sm">Acme</span>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              <NavLinks />
            </div>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-3">
              <button className="hidden md:block px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                Get started
              </button>
              <button
                onClick={() => setOpen(o => !o)}
                className="md:hidden p-2 rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              >
                {open ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-zinc-800 px-4 py-3 space-y-1">
            <NavLinks mobile />
            <button className="w-full mt-2 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg">
              Get started
            </button>
          </div>
        )}
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-white mb-3">Responsive Navbar</h1>
        <p className="text-zinc-500">Resize the window to see the mobile menu.</p>
      </main>
    </div>
  )
}
`,
      'NavLinks.tsx': `const links = ['Product', 'Pricing', 'Docs', 'Blog', 'About']

export default function NavLinks({ mobile = false }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <>
        {links.map(l => (
          <button key={l} className="block w-full text-left px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
            {l}
          </button>
        ))}
      </>
    )
  }
  return (
    <>
      {links.map(l => (
        <button key={l} className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors">
          {l}
        </button>
      ))}
    </>
  )
}
`,
    },
  },

  {
    name: 'Breadcrumbs',
    category: 'Navigation',
    description: 'Dynamic breadcrumb trail with clickable segments and active state',
    files: {
      'App.tsx': `import { useState } from 'react'

type Crumb = { label: string; href?: string }

const PAGES: Record<string, Crumb[]> = {
  home: [{ label: 'Home' }],
  products: [{ label: 'Home', href: '#' }, { label: 'Products' }],
  category: [{ label: 'Home', href: '#' }, { label: 'Products', href: '#' }, { label: 'Electronics' }],
  product: [{ label: 'Home', href: '#' }, { label: 'Products', href: '#' }, { label: 'Electronics', href: '#' }, { label: 'iPhone 15 Pro' }],
}

function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm">
        {crumbs.map((crumb, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span className="text-zinc-600">/</span>}
            {crumb.href ? (
              <a href={crumb.href} className="text-blue-400 hover:text-blue-300 transition-colors">{crumb.label}</a>
            ) : (
              <span className="text-zinc-300 font-medium">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function App() {
  const [page, setPage] = useState<keyof typeof PAGES>('product')

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <h2 className="text-lg font-semibold text-white mb-6">Breadcrumb Demo</h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-6">
          <Breadcrumb crumbs={PAGES[page]} />
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(PAGES) as Array<keyof typeof PAGES>).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={\`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors \${
                page === p ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
              }\`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
`,
    },
  },

  // ─── Data Display ─────────────────────────────────────────────────────────
  {
    name: 'Card Grid',
    category: 'Data Display',
    description: 'Product cards with image placeholder, price, rating, and add-to-cart',
    files: {
      'App.tsx': `import { useState } from 'react'

const products = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, rating: 4.5, reviews: 128, color: 'from-blue-500 to-cyan-500', badge: 'Best Seller' },
  { id: 2, name: 'Mechanical Keyboard', price: 149.99, rating: 4.8, reviews: 84, color: 'from-violet-500 to-purple-500', badge: 'New' },
  { id: 3, name: 'Webcam 4K', price: 99.99, rating: 4.2, reviews: 61, color: 'from-pink-500 to-rose-500', badge: null },
  { id: 4, name: 'USB-C Hub', price: 49.99, rating: 4.6, reviews: 213, color: 'from-emerald-500 to-teal-500', badge: 'Sale' },
  { id: 5, name: 'Desk Lamp', price: 39.99, rating: 4.3, reviews: 95, color: 'from-orange-500 to-amber-500', badge: null },
  { id: 6, name: 'Mouse Pad XL', price: 24.99, rating: 4.7, reviews: 302, color: 'from-indigo-500 to-blue-500', badge: 'Popular' },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-zinc-700'}>★</span>
      ))}
    </div>
  )
}

export default function App() {
  const [cart, setCart] = useState<number[]>([])

  const toggle = (id: number) =>
    setCart(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id])

  return (
    <div className="min-h-screen bg-zinc-950 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <span className="text-sm text-zinc-400">{cart.length} in cart</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(p => {
            const inCart = cart.includes(p.id)
            return (
              <div key={p.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors group">
                <div className={\`h-40 bg-gradient-to-br \${p.color} flex items-center justify-center relative\`}>
                  <span className="text-5xl opacity-80">📦</span>
                  {p.badge && (
                    <span className="absolute top-3 right-3 px-2 py-0.5 bg-black/40 backdrop-blur-sm text-white text-[10px] font-semibold rounded-full">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-zinc-100 mb-1">{p.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Stars rating={p.rating} />
                    <span className="text-xs text-zinc-500">({p.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-white">\${p.price}</span>
                    <button
                      onClick={() => toggle(p.id)}
                      className={\`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors \${
                        inCart
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-blue-600 hover:bg-blue-500 text-white'
                      }\`}
                    >
                      {inCart ? '✓ Added' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
`,
    },
  },

  {
    name: 'Data Table',
    category: 'Data Display',
    description: 'Sortable table with column headers, alternating rows, and search',
    files: {
      'App.tsx': `import { useState, useMemo } from 'react'

type Row = { id: number; name: string; role: string; dept: string; salary: number; status: string }
type SortDir = 'asc' | 'desc'

const data: Row[] = [
  { id: 1, name: 'Alice Johnson', role: 'Engineer', dept: 'Engineering', salary: 120000, status: 'Active' },
  { id: 2, name: 'Bob Smith', role: 'Designer', dept: 'Design', salary: 95000, status: 'Active' },
  { id: 3, name: 'Carol White', role: 'Manager', dept: 'Engineering', salary: 140000, status: 'Active' },
  { id: 4, name: 'Dan Brown', role: 'Analyst', dept: 'Finance', salary: 88000, status: 'Inactive' },
  { id: 5, name: 'Eva Martinez', role: 'Engineer', dept: 'Engineering', salary: 115000, status: 'Active' },
  { id: 6, name: 'Frank Lee', role: 'Marketing', dept: 'Marketing', salary: 82000, status: 'Active' },
  { id: 7, name: 'Grace Kim', role: 'Designer', dept: 'Design', salary: 98000, status: 'Inactive' },
  { id: 8, name: 'Hank Wilson', role: 'Engineer', dept: 'Engineering', salary: 125000, status: 'Active' },
]

const cols: { key: keyof Row; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'dept', label: 'Dept' },
  { key: 'salary', label: 'Salary' },
  { key: 'status', label: 'Status' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<keyof Row>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const handleSort = (key: keyof Row) => {
    if (key === sortKey) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const rows = useMemo(() => {
    return data
      .filter(r => r.name.toLowerCase().includes(query.toLowerCase()) || r.dept.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey]
        const cmp = av < bv ? -1 : av > bv ? 1 : 0
        return sortDir === 'asc' ? cmp : -cmp
      })
  }, [query, sortKey, sortDir])

  return (
    <div className="min-h-screen bg-zinc-950 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-white">Employees</h1>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search…"
            className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 w-48"
          />
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                {cols.map(c => (
                  <th
                    key={c.key}
                    onClick={() => handleSort(c.key)}
                    className="px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider cursor-pointer hover:text-zinc-300 select-none"
                  >
                    {c.label} {sortKey === c.key ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id} className={\`border-b border-zinc-800/50 \${i % 2 === 0 ? '' : 'bg-zinc-800/20'} hover:bg-zinc-800/40 transition-colors\`}>
                  <td className="px-4 py-3 text-zinc-200 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-zinc-400">{r.role}</td>
                  <td className="px-4 py-3 text-zinc-400">{r.dept}</td>
                  <td className="px-4 py-3 text-zinc-300">\${r.salary.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={\`px-2 py-0.5 text-xs font-medium rounded-full \${r.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-700 text-zinc-400'}\`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-zinc-600">No results found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-zinc-600 mt-2">{rows.length} of {data.length} rows</p>
      </div>
    </div>
  )
}
`,
    },
  },

  // ─── Feedback ─────────────────────────────────────────────────────────────
  {
    name: 'Toast Notification',
    category: 'Feedback',
    description: 'Animated toast system with success, error, warning, and info variants',
    files: {
      'App.tsx': `import { useState, useEffect, useCallback } from 'react'

type ToastType = 'success' | 'error' | 'warning' | 'info'
interface Toast { id: number; type: ToastType; message: string }

const icons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
}

const colors: Record<ToastType, string> = {
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  error: 'border-red-500/30 bg-red-500/10 text-red-300',
  warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300',
  info: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
}

const iconColors: Record<ToastType, string> = {
  success: 'bg-emerald-500/20 text-emerald-400',
  error: 'bg-red-500/20 text-red-400',
  warning: 'bg-yellow-500/20 text-yellow-400',
  info: 'bg-blue-500/20 text-blue-400',
}

let nextId = 1

export default function App() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const remove = useCallback((id: number) => setToasts(t => t.filter(x => x.id !== id)), [])

  const add = (type: ToastType, message: string) => {
    const id = nextId++
    setToasts(t => [...t, { id, type, message }])
  }

  useEffect(() => {
    if (!toasts.length) return
    const latest = toasts[toasts.length - 1]
    const timer = setTimeout(() => remove(latest.id), 3500)
    return () => clearTimeout(timer)
  }, [toasts, remove])

  const examples: { type: ToastType; label: string; msg: string }[] = [
    { type: 'success', label: 'Success', msg: 'Changes saved successfully!' },
    { type: 'error', label: 'Error', msg: 'Something went wrong. Please try again.' },
    { type: 'warning', label: 'Warning', msg: 'Your session will expire in 5 minutes.' },
    { type: 'info', label: 'Info', msg: 'A new version is available.' },
  ]

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Toast Notifications</h1>
        <p className="text-zinc-500 text-sm mb-8">Auto-dismiss after 3.5 seconds</p>

        <div className="flex flex-wrap gap-3 justify-center">
          {examples.map(({ type, label, msg }) => (
            <button
              key={type}
              onClick={() => add(type, msg)}
              className={\`px-4 py-2 rounded-xl text-sm font-medium transition-colors \${
                type === 'success' ? 'bg-emerald-600 hover:bg-emerald-500 text-white' :
                type === 'error' ? 'bg-red-600 hover:bg-red-500 text-white' :
                type === 'warning' ? 'bg-yellow-600 hover:bg-yellow-500 text-white' :
                'bg-blue-600 hover:bg-blue-500 text-white'
              }\`}
            >
              Show {label}
            </button>
          ))}
        </div>
      </div>

      {/* Toast container */}
      <div className="fixed bottom-5 right-5 flex flex-col gap-2 w-80 z-50">
        {toasts.map(t => (
          <div
            key={t.id}
            className={\`flex items-start gap-3 p-3 rounded-xl border \${colors[t.type]} shadow-lg animate-in\`}
          >
            <span className={\`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold \${iconColors[t.type]}\`}>
              {icons[t.type]}
            </span>
            <p className="text-sm flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-current opacity-50 hover:opacity-100 text-xs flex-shrink-0">✕</button>
          </div>
        ))}
      </div>
    </div>
  )
}
`,
    },
  },

  {
    name: 'Modal Dialog',
    category: 'Feedback',
    description: 'Accessible modal dialog with backdrop, keyboard dismiss, and variants',
    files: {
      'App.tsx': `import { useState, useEffect } from 'react'

type ModalVariant = 'info' | 'confirm' | 'form'

interface ModalProps {
  open: boolean
  onClose: () => void
  variant: ModalVariant
}

function Modal({ open, onClose, variant }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        {variant === 'info' && (
          <div className="p-6">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-2xl mx-auto mb-4">ℹ️</div>
            <h2 className="text-lg font-bold text-white text-center mb-2">What's new in v2.0</h2>
            <p className="text-sm text-zinc-400 text-center mb-6">We've completely redesigned the editor experience with better performance, new shortcuts, and a revamped UI.</p>
            <button onClick={onClose} className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-colors">
              Got it
            </button>
          </div>
        )}

        {variant === 'confirm' && (
          <div className="p-6">
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-2xl mx-auto mb-4">⚠️</div>
            <h2 className="text-lg font-bold text-white text-center mb-2">Delete project?</h2>
            <p className="text-sm text-zinc-400 text-center mb-6">This action cannot be undone. All files and save slots will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-xl text-sm transition-colors">
                Cancel
              </button>
              <button onClick={onClose} className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl text-sm transition-colors">
                Delete
              </button>
            </div>
          </div>
        )}

        {variant === 'form' && (
          <div>
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
              <h2 className="font-bold text-white">Rename project</h2>
              <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300 text-sm">✕</button>
            </div>
            <div className="p-5">
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Project name</label>
              <input
                autoFocus
                defaultValue="My Playground"
                className="w-full px-3 py-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
              <p className="text-xs text-zinc-600 mt-1.5">Max 50 characters</p>
            </div>
            <div className="flex gap-3 px-5 pb-5">
              <button onClick={onClose} className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-xl text-sm transition-colors">
                Cancel
              </button>
              <button onClick={onClose} className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-colors">
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [modal, setModal] = useState<ModalVariant | null>(null)

  const variants: { v: ModalVariant; label: string; color: string }[] = [
    { v: 'info', label: 'Info Modal', color: 'bg-blue-600 hover:bg-blue-500' },
    { v: 'confirm', label: 'Confirm Dialog', color: 'bg-red-600 hover:bg-red-500' },
    { v: 'form', label: 'Form Modal', color: 'bg-violet-600 hover:bg-violet-500' },
  ]

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Modal Dialogs</h1>
        <p className="text-zinc-500 text-sm mb-8">Click outside or press Esc to close</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {variants.map(({ v, label, color }) => (
            <button key={v} onClick={() => setModal(v)} className={\`px-5 py-2.5 \${color} text-white font-semibold rounded-xl text-sm transition-colors\`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {modal && <Modal open variant={modal} onClose={() => setModal(null)} />}
    </div>
  )
}
`,
    },
  },
]
