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

  // ─── Layout (more) ──────────────────────────────────────────────────────────
  {
    name: 'Pricing Cards',
    category: 'Layout',
    description: 'Three-tier pricing comparison with feature lists and highlight on popular plan',
    files: {
      'App.tsx': `export default function App() {
  const plans = [
    { name: 'Starter', price: 9, features: ['5 Projects', '10GB Storage', 'Email Support', 'Basic Analytics'], highlighted: false },
    { name: 'Pro', price: 29, features: ['Unlimited Projects', '100GB Storage', 'Priority Support', 'Advanced Analytics', 'Custom Domain', 'API Access'], highlighted: true },
    { name: 'Enterprise', price: 99, features: ['Everything in Pro', '1TB Storage', '24/7 Phone Support', 'SSO & SAML', 'Dedicated Manager', 'SLA Guarantee', 'Custom Integrations'], highlighted: false },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-8">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Simple Pricing</h1>
          <p className="text-slate-400 text-lg">Choose the plan that fits your needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(plan => (
            <div key={plan.name} className={\`rounded-2xl p-8 \${plan.highlighted ? 'bg-gradient-to-b from-blue-600 to-blue-700 ring-2 ring-blue-400 scale-105 shadow-2xl shadow-blue-500/20' : 'bg-slate-800/60 border border-slate-700'}\`}>
              <h3 className={\`text-lg font-semibold \${plan.highlighted ? 'text-blue-100' : 'text-slate-300'}\`}>{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className={\`text-5xl font-bold \${plan.highlighted ? 'text-white' : 'text-slate-100'}\`}>\${plan.price}</span>
                <span className={\`\${plan.highlighted ? 'text-blue-200' : 'text-slate-500'}\`}>/mo</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map(f => (
                  <li key={f} className={\`flex items-center gap-2 text-sm \${plan.highlighted ? 'text-blue-100' : 'text-slate-400'}\`}>
                    <span className={\`\${plan.highlighted ? 'text-blue-300' : 'text-emerald-400'}\`}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={\`mt-8 w-full py-2.5 rounded-lg font-medium text-sm transition \${plan.highlighted ? 'bg-white text-blue-600 hover:bg-blue-50' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}\`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
`,
    },
  },
  {
    name: 'Feature Grid',
    category: 'Layout',
    description: 'Bento-style feature showcase grid with icons and descriptions',
    files: {
      'App.tsx': `export default function App() {
  const features = [
    { icon: '⚡', title: 'Lightning Fast', desc: 'Built on cutting-edge technology for blazing performance', color: 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30' },
    { icon: '🔒', title: 'Secure by Default', desc: 'Enterprise-grade security with end-to-end encryption', color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30' },
    { icon: '🎨', title: 'Beautiful UI', desc: 'Crafted with attention to detail for delightful experiences', color: 'from-pink-500/20 to-rose-500/20 border-pink-500/30' },
    { icon: '🔌', title: 'Extensible', desc: 'Plugin architecture that adapts to your workflow', color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30' },
    { icon: '📊', title: 'Analytics', desc: 'Deep insights into usage patterns and performance metrics', color: 'from-violet-500/20 to-purple-500/20 border-violet-500/30' },
    { icon: '🌍', title: 'Global CDN', desc: 'Content delivered from 200+ edge locations worldwide', color: 'from-cyan-500/20 to-sky-500/20 border-cyan-500/30' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-white text-center mb-2">Everything You Need</h1>
        <p className="text-slate-400 text-center mb-12">Powerful features to supercharge your workflow</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(f => (
            <div key={f.title} className={\`bg-gradient-to-br \${f.color} border rounded-xl p-6 hover:scale-[1.02] transition-transform cursor-default\`}>
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
`,
    },
  },

  // ─── Forms (more) ───────────────────────────────────────────────────────────
  {
    name: 'Multi-Step Form',
    category: 'Forms',
    description: 'Wizard-style form with step indicator, validation, and animated transitions',
    files: {
      'App.tsx': `import { useState } from 'react'

const STEPS = ['Account', 'Profile', 'Confirm']

export default function App() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ email: '', password: '', name: '', bio: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (step === 0) {
      if (!data.email.includes('@')) errs.email = 'Valid email required'
      if (data.password.length < 6) errs.password = 'Min 6 characters'
    }
    if (step === 1) {
      if (!data.name.trim()) errs.name = 'Name required'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = () => { if (validate()) setStep(s => Math.min(s + 1, 2)) }
  const prev = () => setStep(s => Math.max(s - 1, 0))
  const update = (field: string, value: string) => setData(d => ({ ...d, [field]: value }))

  const Field = ({ label, field, type = 'text', placeholder = '' }: { label: string, field: string, type?: string, placeholder?: string }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      {type === 'textarea' ? (
        <textarea value={(data as any)[field]} onChange={e => update(field, e.target.value)} placeholder={placeholder}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none h-24" />
      ) : (
        <input type={type} value={(data as any)[field]} onChange={e => update(field, e.target.value)} placeholder={placeholder}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" />
      )}
      {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Step indicator */}
        <div className="flex items-center justify-between mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={\`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold \${i <= step ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'}\`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={\`ml-2 text-sm \${i <= step ? 'text-white' : 'text-slate-600'}\`}>{s}</span>
              {i < STEPS.length - 1 && <div className={\`w-12 h-0.5 mx-3 \${i < step ? 'bg-blue-500' : 'bg-slate-800'}\`} />}
            </div>
          ))}
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          {step === 0 && (<>
            <h2 className="text-xl font-bold text-white mb-4">Create Account</h2>
            <Field label="Email" field="email" type="email" placeholder="you@example.com" />
            <Field label="Password" field="password" type="password" placeholder="Min 6 characters" />
          </>)}
          {step === 1 && (<>
            <h2 className="text-xl font-bold text-white mb-4">Your Profile</h2>
            <Field label="Full Name" field="name" placeholder="John Doe" />
            <Field label="Bio" field="bio" type="textarea" placeholder="Tell us about yourself..." />
          </>)}
          {step === 2 && (
            <div className="text-center py-6">
              <div className="text-4xl mb-3">🎉</div>
              <h2 className="text-xl font-bold text-white mb-2">All Set!</h2>
              <p className="text-slate-400 text-sm mb-4">Review your details:</p>
              <div className="text-left bg-slate-900/50 rounded-lg p-4 text-sm space-y-1">
                <p className="text-slate-400">Email: <span className="text-white">{data.email}</span></p>
                <p className="text-slate-400">Name: <span className="text-white">{data.name}</span></p>
                {data.bio && <p className="text-slate-400">Bio: <span className="text-white">{data.bio}</span></p>}
              </div>
            </div>
          )}

          <div className="flex justify-between mt-6">
            <button onClick={prev} className={\`px-4 py-2 rounded-lg text-sm \${step === 0 ? 'invisible' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}\`}>Back</button>
            <button onClick={step === 2 ? () => alert('Submitted!') : next}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-400 transition">
              {step === 2 ? 'Submit' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
`,
    },
  },
  {
    name: 'Settings Form',
    category: 'Forms',
    description: 'Settings page with toggles, selects, and section grouping',
    files: {
      'App.tsx': `import { useState } from 'react'

export default function App() {
  const [settings, setSettings] = useState({
    notifications: true, emailDigest: false, darkMode: true,
    language: 'en', timezone: 'UTC', visibility: 'public',
  })

  const toggle = (key: string) => setSettings(s => ({ ...s, [key]: !(s as any)[key] }))
  const set = (key: string, val: string) => setSettings(s => ({ ...s, [key]: val }))

  const Toggle = ({ label, desc, field }: { label: string, desc: string, field: string }) => (
    <div className="flex items-center justify-between py-3">
      <div><p className="text-sm text-white">{label}</p><p className="text-xs text-slate-500">{desc}</p></div>
      <button onClick={() => toggle(field)}
        className={\`w-11 h-6 rounded-full transition-colors \${(settings as any)[field] ? 'bg-blue-500' : 'bg-slate-700'}\`}>
        <div className={\`w-5 h-5 bg-white rounded-full shadow transition-transform \${(settings as any)[field] ? 'translate-x-5.5' : 'translate-x-0.5'}\`} />
      </button>
    </div>
  )

  const Select = ({ label, field, options }: { label: string, field: string, options: {v: string, l: string}[] }) => (
    <div className="flex items-center justify-between py-3">
      <p className="text-sm text-white">{label}</p>
      <select value={(settings as any)[field]} onChange={e => set(field, e.target.value)}
        className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500">
        {options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl divide-y divide-slate-700/50">
          <div className="p-5">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Notifications</h2>
            <Toggle label="Push Notifications" desc="Receive push notifications on your device" field="notifications" />
            <Toggle label="Email Digest" desc="Weekly summary of activity" field="emailDigest" />
          </div>
          <div className="p-5">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Appearance</h2>
            <Toggle label="Dark Mode" desc="Use dark color scheme" field="darkMode" />
          </div>
          <div className="p-5">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Preferences</h2>
            <Select label="Language" field="language" options={[{v:'en',l:'English'},{v:'fr',l:'Français'},{v:'es',l:'Español'},{v:'de',l:'Deutsch'}]} />
            <Select label="Timezone" field="timezone" options={[{v:'UTC',l:'UTC'},{v:'EST',l:'EST'},{v:'PST',l:'PST'},{v:'CET',l:'CET'}]} />
            <Select label="Profile Visibility" field="visibility" options={[{v:'public',l:'Public'},{v:'private',l:'Private'},{v:'friends',l:'Friends Only'}]} />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition">Cancel</button>
          <button onClick={() => alert(JSON.stringify(settings, null, 2))}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-400 transition">Save Changes</button>
        </div>
      </div>
    </div>
  )
}
`,
    },
  },

  // ─── Navigation (more) ──────────────────────────────────────────────────────
  {
    name: 'Tabs Component',
    category: 'Navigation',
    description: 'Animated tab navigation with content panels and indicator',
    files: {
      'App.tsx': `import { useState } from 'react'

const TABS = [
  { id: 'overview', label: 'Overview', content: 'This is the overview panel. It provides a high-level summary of all the important information you need to know. The dashboard shows key metrics, recent activity, and quick actions.' },
  { id: 'analytics', label: 'Analytics', content: 'Analytics panel showing detailed statistics and charts. Track your performance over time with interactive graphs and customizable date ranges. Export reports in PDF or CSV format.' },
  { id: 'reports', label: 'Reports', content: 'Generate and view reports here. Create custom reports by selecting metrics, time periods, and filters. Schedule automated reports to be delivered to your inbox.' },
  { id: 'settings', label: 'Settings', content: 'Configure your preferences and account settings. Manage notifications, security options, integrations, and billing information all in one place.' },
]

export default function App() {
  const [active, setActive] = useState('overview')
  const tab = TABS.find(t => t.id === active)!

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
          <div className="flex border-b border-slate-700 relative">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setActive(t.id)}
                className={\`flex-1 px-4 py-3 text-sm font-medium transition-colors relative \${active === t.id ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'}\`}>
                {t.label}
                {active === t.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400" />}
              </button>
            ))}
          </div>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-white mb-3">{tab.label}</h2>
            <p className="text-slate-400 text-sm leading-relaxed">{tab.content}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
`,
    },
  },
  {
    name: 'Command Palette',
    category: 'Navigation',
    description: 'Spotlight-style command palette with fuzzy search and keyboard navigation',
    files: {
      'App.tsx': `import { useState, useEffect, useRef } from 'react'

const COMMANDS = [
  { id: 1, icon: '📄', label: 'New File', shortcut: 'Cmd+N', group: 'File' },
  { id: 2, icon: '📂', label: 'Open Project', shortcut: 'Cmd+O', group: 'File' },
  { id: 3, icon: '💾', label: 'Save All', shortcut: 'Cmd+Shift+S', group: 'File' },
  { id: 4, icon: '🔍', label: 'Find in Files', shortcut: 'Cmd+Shift+F', group: 'Search' },
  { id: 5, icon: '🔄', label: 'Replace', shortcut: 'Cmd+H', group: 'Search' },
  { id: 6, icon: '🎨', label: 'Change Theme', shortcut: '', group: 'Preferences' },
  { id: 7, icon: '⚙', label: 'Settings', shortcut: 'Cmd+,', group: 'Preferences' },
  { id: 8, icon: '📦', label: 'Install Extension', shortcut: '', group: 'Extensions' },
  { id: 9, icon: '🖥', label: 'Toggle Terminal', shortcut: 'Cmd+\`', group: 'View' },
  { id: 10, icon: '📐', label: 'Toggle Sidebar', shortcut: 'Cmd+B', group: 'View' },
  { id: 11, icon: '🐛', label: 'Start Debugging', shortcut: 'F5', group: 'Debug' },
  { id: 12, icon: '🚀', label: 'Deploy', shortcut: '', group: 'Actions' },
]

export default function App() {
  const [open, setOpen] = useState(true)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = query
    ? COMMANDS.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
    : COMMANDS

  const groups = [...new Set(filtered.map(c => c.group))]

  useEffect(() => { if (open) { setQuery(''); setSelected(0); inputRef.current?.focus() } }, [open])

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
    if (e.key === 'Enter' && filtered[selected]) { alert(\`Executed: \${filtered[selected].label}\`); setOpen(false) }
    if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      {!open && (
        <button onClick={() => setOpen(true)} className="px-6 py-3 bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-sm hover:bg-slate-700 transition flex items-center gap-3">
          <span>Open Command Palette</span>
          <kbd className="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-400">Cmd+K</kbd>
        </button>
      )}
      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] z-50" onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-4 border-b border-slate-800">
              <span className="text-slate-500">🔍</span>
              <input ref={inputRef} value={query} onChange={e => { setQuery(e.target.value); setSelected(0) }} onKeyDown={handleKey}
                placeholder="Type a command..." className="flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder-slate-600" />
              <kbd className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">ESC</kbd>
            </div>
            <div className="max-h-72 overflow-y-auto py-2">
              {groups.map(group => (
                <div key={group}>
                  <div className="px-4 py-1 text-[10px] font-semibold text-slate-600 uppercase tracking-wider">{group}</div>
                  {filtered.filter(c => c.group === group).map(cmd => {
                    const idx = filtered.indexOf(cmd)
                    return (
                      <button key={cmd.id} onClick={() => { alert(\`Executed: \${cmd.label}\`); setOpen(false) }}
                        onMouseEnter={() => setSelected(idx)}
                        className={\`w-full flex items-center justify-between px-4 py-2 text-sm \${idx === selected ? 'bg-blue-500/20 text-blue-300' : 'text-slate-400 hover:bg-slate-800'}\`}>
                        <span className="flex items-center gap-3"><span>{cmd.icon}</span>{cmd.label}</span>
                        {cmd.shortcut && <kbd className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-600">{cmd.shortcut}</kbd>}
                      </button>
                    )
                  })}
                </div>
              ))}
              {filtered.length === 0 && <div className="px-4 py-6 text-center text-sm text-slate-600">No commands found</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
`,
    },
  },

  // ─── Data Display (more) ────────────────────────────────────────────────────
  {
    name: 'Stats Dashboard',
    category: 'Data Display',
    description: 'Metric cards with sparkline-style progress bars and trend indicators',
    files: {
      'App.tsx': `export default function App() {
  const stats = [
    { label: 'Revenue', value: '$48,250', change: '+12.5%', up: true, progress: 72, color: 'bg-emerald-500' },
    { label: 'Users', value: '2,430', change: '+8.2%', up: true, progress: 58, color: 'bg-blue-500' },
    { label: 'Orders', value: '1,210', change: '-3.1%', up: false, progress: 45, color: 'bg-violet-500' },
    { label: 'Conversion', value: '3.24%', change: '+0.8%', up: true, progress: 82, color: 'bg-amber-500' },
  ]

  const activities = [
    { time: '2 min ago', text: 'New order #1234 placed', dot: 'bg-emerald-500' },
    { time: '15 min ago', text: 'User john@email.com signed up', dot: 'bg-blue-500' },
    { time: '1 hour ago', text: 'Payment of $299 received', dot: 'bg-violet-500' },
    { time: '3 hours ago', text: 'Server CPU spike detected', dot: 'bg-amber-500' },
    { time: '5 hours ago', text: 'Deployment v2.4.1 completed', dot: 'bg-emerald-500' },
  ]

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-white mb-2">{s.value}</p>
              <div className="flex items-center gap-2 mb-3">
                <span className={\`text-xs font-medium \${s.up ? 'text-emerald-400' : 'text-red-400'}\`}>{s.change}</span>
                <span className="text-xs text-slate-600">vs last month</span>
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div className={\`h-full rounded-full \${s.color} transition-all\`} style={{ width: s.progress + '%' }} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {activities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={\`w-2 h-2 rounded-full mt-1.5 \${a.dot}\`} />
                <div className="flex-1">
                  <p className="text-sm text-slate-300">{a.text}</p>
                  <p className="text-xs text-slate-600">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
`,
    },
  },
  {
    name: 'User Profile Card',
    category: 'Data Display',
    description: 'Profile card with avatar, stats, social links and action buttons',
    files: {
      'App.tsx': `export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <div className="w-full max-w-sm">
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
          {/* Banner */}
          <div className="h-24 bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600" />

          {/* Avatar */}
          <div className="px-6 -mt-12">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-violet-400 border-4 border-slate-800 flex items-center justify-center text-3xl">
              👨‍💻
            </div>
          </div>

          {/* Info */}
          <div className="px-6 pt-3 pb-5">
            <h2 className="text-xl font-bold text-white">Alex Morgan</h2>
            <p className="text-sm text-slate-400">Senior Frontend Developer</p>
            <p className="text-sm text-slate-500 mt-2">Building beautiful interfaces with React & Tailwind. Open source enthusiast. Coffee addict.</p>

            {/* Stats */}
            <div className="flex gap-6 mt-4 py-4 border-y border-slate-700/50">
              <div className="text-center">
                <p className="text-lg font-bold text-white">128</p>
                <p className="text-[10px] text-slate-500 uppercase">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">4.2k</p>
                <p className="text-[10px] text-slate-500 uppercase">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">892</p>
                <p className="text-[10px] text-slate-500 uppercase">Following</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['React', 'TypeScript', 'Tailwind', 'Node.js'].map(tag => (
                <span key={tag} className="px-2.5 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full">{tag}</span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-5">
              <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-400 transition">Follow</button>
              <button className="flex-1 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-600 transition">Message</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
`,
    },
  },

  // ─── Feedback (more) ────────────────────────────────────────────────────────
  {
    name: 'Skeleton Loader',
    category: 'Feedback',
    description: 'Animated skeleton loading placeholders for cards, lists and profiles',
    files: {
      'App.tsx': `import { useState } from 'react'

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={\`bg-slate-700/50 rounded animate-pulse \${className}\`} />
}

function CardSkeleton() {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
      <Skeleton className="h-40 w-full rounded-lg mb-4" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-3 w-full mb-1" />
      <Skeleton className="h-3 w-5/6 mb-4" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-20 rounded-lg" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  )
}

function ListSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
          <Skeleton className="w-10 h-10 rounded-full shrink-0" />
          <div className="flex-1">
            <Skeleton className="h-3.5 w-1/3 mb-2" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  )
}

function ProfileSkeleton() {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 text-center">
      <Skeleton className="w-20 h-20 rounded-full mx-auto mb-4" />
      <Skeleton className="h-5 w-32 mx-auto mb-2" />
      <Skeleton className="h-3 w-48 mx-auto mb-4" />
      <div className="flex justify-center gap-8 mb-4">
        <div><Skeleton className="h-5 w-10 mx-auto mb-1" /><Skeleton className="h-2.5 w-14" /></div>
        <div><Skeleton className="h-5 w-10 mx-auto mb-1" /><Skeleton className="h-2.5 w-14" /></div>
        <div><Skeleton className="h-5 w-10 mx-auto mb-1" /><Skeleton className="h-2.5 w-14" /></div>
      </div>
      <Skeleton className="h-9 w-full rounded-lg" />
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Skeleton Loaders</h1>
          <button onClick={() => setLoading(!loading)}
            className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-400 transition">
            {loading ? 'Show Content' : 'Show Skeletons'}
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CardSkeleton />
            <ListSkeleton />
            <ProfileSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <div className="h-40 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg mb-4 flex items-center justify-center text-4xl">🎨</div>
              <h3 className="text-white font-semibold mb-1">Beautiful Design</h3>
              <p className="text-slate-400 text-sm mb-4">Crafted with care and attention to every detail.</p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-lg">View</button>
                <button className="px-3 py-1.5 bg-slate-700 text-slate-300 text-xs rounded-lg">Share</button>
              </div>
            </div>
            <div className="space-y-3">
              {['Alice', 'Bob', 'Carol', 'Dan'].map(name => (
                <div key={name} className="flex items-center gap-3 p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-sm font-bold text-white">{name[0]}</div>
                  <div className="flex-1"><p className="text-sm text-white">{name}</p><p className="text-xs text-slate-500">Online</p></div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Active</span>
                </div>
              ))}
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 mx-auto mb-4 flex items-center justify-center text-3xl">👤</div>
              <h3 className="text-white font-semibold">John Doe</h3>
              <p className="text-slate-500 text-sm mb-4">Developer</p>
              <div className="flex justify-center gap-8 mb-4">
                <div><p className="text-white font-bold">42</p><p className="text-[10px] text-slate-500">Posts</p></div>
                <div><p className="text-white font-bold">1.2k</p><p className="text-[10px] text-slate-500">Followers</p></div>
                <div><p className="text-white font-bold">89</p><p className="text-[10px] text-slate-500">Following</p></div>
              </div>
              <button className="w-full py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-400 transition">Follow</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
`,
    },
  },
  {
    name: 'Empty States',
    category: 'Feedback',
    description: 'Collection of empty state illustrations with CTAs for common scenarios',
    files: {
      'App.tsx': `import { useState } from 'react'

const STATES = [
  { id: 'inbox', icon: '📬', title: 'No messages yet', desc: 'When you receive messages, they will appear here.', action: 'Compose Message' },
  { id: 'search', icon: '🔍', title: 'No results found', desc: 'Try adjusting your search or filters to find what you are looking for.', action: 'Clear Filters' },
  { id: 'files', icon: '📁', title: 'No files uploaded', desc: 'Drag and drop files here, or click the button below to browse.', action: 'Upload Files' },
  { id: 'error', icon: '⚠️', title: 'Something went wrong', desc: 'We encountered an unexpected error. Please try again later.', action: 'Try Again' },
  { id: 'success', icon: '✅', title: 'All caught up!', desc: 'You have completed all your tasks. Take a well-deserved break!', action: 'View Archive' },
]

export default function App() {
  const [active, setActive] = useState('inbox')
  const state = STATES.find(s => s.id === active)!

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Selector */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {STATES.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className={\`px-3 py-1.5 text-xs rounded-full transition \${active === s.id ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}\`}>
              {s.icon} {s.id}
            </button>
          ))}
        </div>

        {/* Empty State */}
        <div className="bg-slate-800/30 border border-slate-700/50 border-dashed rounded-2xl p-12 text-center">
          <div className="text-6xl mb-5">{state.icon}</div>
          <h2 className="text-xl font-semibold text-white mb-2">{state.title}</h2>
          <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">{state.desc}</p>
          <button className="px-5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-400 transition">
            {state.action}
          </button>
        </div>
      </div>
    </div>
  )
}
`,
    },
  },
]
