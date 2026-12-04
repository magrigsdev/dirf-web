import { renderToStaticMarkup } from 'react-dom/server'
import Home from '../src/components/Home.jsx'

export default function renderHome() {
  return renderToStaticMarkup(<Home />)
}
