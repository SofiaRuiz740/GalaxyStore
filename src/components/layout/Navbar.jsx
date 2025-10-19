import TopHeader from "./TopHeader.jsx"
import MainNavbar from "./MainNavbar.jsx"

export default function Navbar() {
  return (
    <header className="w-full fixed top-0 z-50">
      <TopHeader />
      <MainNavbar />
    </header>
  )
}
