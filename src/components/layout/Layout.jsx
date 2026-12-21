import Navbar from './Navbar'
import Footer from './Footer'
import CursorGlow from '../ui/CursorGlow'

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <Navbar />
      <main className="relative z-[2]">{children}</main>
      <Footer />
    </div>
  )
}
