import { Link } from 'react-router'

export function Brand() {
  return (
    <Link className="brand brand-has-logo" to="/" aria-label="IKASLÉ Productions home">
      <img
        src="/assets/logo.png"
        alt="IKASLÉ Productions"
        className="brand-logo-img"
        decoding="async"
      />
    </Link>
  )
}
