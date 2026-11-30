import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Container } from '../ui/Container'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useTheme } from '../../context/ThemeContext'
import { useWishlist } from '../../context/WishlistContext'

export function Header() {
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const { totalWishlist } = useWishlist()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-velvety-green text-white border-b border-white/10 transition-colors">
      <Container className="py-5 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="flex flex-col">
          <span className="font-serif lining-nums text-2xl tracking-widest uppercase">
            10X Shop
          </span>
          <span className="text-[10px] tracking-widest uppercase text-white/80">
            Beauty &amp; Personal Care
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-xs tracking-wider uppercase font-medium">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'text-white underline underline-offset-4 font-semibold'
                : 'text-white/80 hover:text-white transition-colors'
            }
          >
            Catalog
          </NavLink>

          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `flex items-center gap-1.5 ${
                isActive
                  ? 'text-white underline underline-offset-4 font-semibold'
                  : 'text-white/80 hover:text-white transition-colors'
              }`
            }
          >
            <span>♥ Wishlist</span>
            {totalWishlist > 0 && (
              <span className="bg-stone-100 text-stone-900 text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {totalWishlist}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-1.5 ${
                isActive
                  ? 'text-white underline underline-offset-4 font-semibold'
                  : 'text-white/80 hover:text-white transition-colors'
              }`
            }
          >
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="bg-stone-100 text-stone-900 text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {totalItems}
              </span>
            )}
          </NavLink>

          {user.isLoggedIn && (
            <>
              <NavLink
                to="/orders"
                className={({ isActive }) =>
                  isActive
                    ? 'text-white underline underline-offset-4 font-semibold'
                    : 'text-white/80 hover:text-white transition-colors'
                }
              >
                Orders
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive
                    ? 'text-white underline underline-offset-4 font-semibold'
                    : 'text-white/80 hover:text-white transition-colors'
                }
              >
                Profile
              </NavLink>
            </>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light theme"
            className="border border-white/30 hover:bg-white/10 text-white px-3 py-1.5 rounded-xs text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            {theme === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>

          {user.isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link
                to="/profile"
                className="text-white/90 hover:text-white normal-case"
              >
                Hi, {user.username}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="bg-stone-100 text-stone-900 hover:bg-stone-200 px-3.5 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <NavLink
                to="/register"
                className="border border-white/40 hover:bg-white/10 text-white px-3.5 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Register
              </NavLink>
              <NavLink
                to="/login"
                className="bg-stone-100 text-stone-900 hover:bg-stone-200 px-3.5 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Log in
              </NavLink>
            </div>
          )}
        </nav>
      </Container>
    </header>
  )
}
