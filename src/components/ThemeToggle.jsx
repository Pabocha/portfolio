import { useTheme } from '../context/ThemeContext'
import Icon from './Icon'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      className="icon-btn"
      aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
    >
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  )
}
