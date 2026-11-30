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

          {/* Compact Sun / Moon Icon Button at the far right edge */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="w-8 h-8 rounded-full border border-white/25 hover:bg-white/15 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            {theme === 'dark' ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
            )}
          </button>
        </nav>
      </Container>
    </header>
  )
}
