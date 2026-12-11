import { lazy, Suspense, useEffect, ReactNode } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import Lenis from "lenis"
import Home from "./pages/Home"
import Privacy from "./pages/Privacy"
import Offer from "./pages/Offer"
import Contacts from "./pages/Contacts"
import Consent from "./pages/Consent"
import Health from "./pages/Health"
import Admin from "./pages/Admin"
import NotFound from "./pages/NotFound"
import Order from "./pages/Order"
import Track from "./pages/Track"
import Checklist from "./pages/Checklist"
import Blog from "./pages/Blog"
import BlogPost from "./pages/BlogPost"
import Services from "./pages/Services"
import Pay from "./pages/Pay"
import Legal from "./pages/Legal"
import { Navbar } from "./components/Navbar"
import { Footer } from "./components/Footer"
import { ScrollProgress } from "./components/ScrollProgress"
import { PageWipe } from "./components/PageWipe"
import { LeadModal } from "./components/LeadModal"
import { MobileSticky } from "./components/MobileSticky"
import { BackToTop } from "./components/BackToTop"

const Family = lazy(() => import("./pages/Family"))
const PropiskaRebenka = lazy(() => import("./pages/PropiskaRebenka"))
const BezSobstvennogoZhilya = lazy(() => import("./pages/BezSobstvennogoZhilya"))
const OtSobstvennika = lazy(() => import("./pages/OtSobstvennika"))
const NovayaMoskva = lazy(() => import("./pages/NovayaMoskva"))
const Ceny = lazy(() => import("./pages/Ceny"))
const Oformlenie = lazy(() => import("./pages/Oformlenie"))
const Dokumenty = lazy(() => import("./pages/Dokumenty"))
const OKompanii = lazy(() => import("./pages/OKompanii"))
const Dogovor = lazy(() => import("./pages/Dogovor"))
const CookiePage = lazy(() => import("./pages/Cookie"))

/** Плавный скролл (Lenis) + скролл к якорям/наверх при смене маршрута */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (hash) {
      // querySelector бросает DOMException на недопустимых CSS-селекторах
      // (например, хэш-токен трекера вида #1AbC...). Не даём приложению упасть.
      try {
        const el = document.querySelector(hash)
        if (el) {
          el.scrollIntoView({ behavior: "smooth" })
          return
        }
      } catch {
        // Некорректный селектор — просто переходим к якорю/началу страницы
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [pathname, hash])

  return null
}

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm"
      >
        Перейти к содержимому
      </a>
      <ScrollProgress />
      <PageWipe />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileSticky />
      <BackToTop />
      <LeadModal />
    </div>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/order" element={<Order />} />
            <Route path="/track" element={<Track />} />
            <Route path="/checklist" element={<Checklist />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/services" element={<Services />} />
            <Route
              path="/ceny"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <Ceny />
                </Suspense>
              }
            />
            <Route
              path="/oformlenie"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <Oformlenie />
                </Suspense>
              }
            />
            <Route
              path="/dokumenty"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <Dokumenty />
                </Suspense>
              }
            />
            <Route
              path="/o-kompanii"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <OKompanii />
                </Suspense>
              }
            />
            <Route
              path="/dogovor"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <Dogovor />
                </Suspense>
              }
            />
            <Route
              path="/cookie"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <CookiePage />
                </Suspense>
              }
            />
            <Route
              path="/dlya-semi"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <Family />
                </Suspense>
              }
            />
            <Route path="/pay/:id" element={<Pay />} />
            <Route
              path="/propiska-rebenka"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <PropiskaRebenka />
                </Suspense>
              }
            />
            <Route
              path="/bez-sobstvennogo-zhilya"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <BezSobstvennogoZhilya />
                </Suspense>
              }
            />
            <Route
              path="/ot-sobstvennika"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <OtSobstvennika />
                </Suspense>
              }
            />
            <Route
              path="/novaya-moskva"
              element={
                <Suspense fallback={<div className="px-5 py-32 text-center text-muted" role="status">Загружаем страницу…</div>}>
                  <NovayaMoskva />
                </Suspense>
              }
            />
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/consent" element={<Consent />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/health" element={<Health />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
