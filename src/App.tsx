import { Routes, Route, Outlet } from 'react-router-dom'
import { BlogList } from './features/blog-list/BlogList'
import { BlogDetail } from './features/blog-detail/BlogDetail'
import { CreateBlog } from './features/create-blog/CreateBlog'
import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "@/components/mode-toggle"

function Layout() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background font-sans text-foreground">
        {/* Header */}
        <header className="border-b p-4 flex justify-between items-center bg-card sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg font-bold shadow-md">CA MONK</div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 text-sm text-muted-foreground font-medium">
              <a href="#" className="hover:text-foreground transition-colors">Tools</a>
              <a href="#" className="hover:text-foreground transition-colors">Practice</a>
              <a href="#" className="hover:text-foreground transition-colors">Events</a>
              <a href="#" className="hover:text-foreground transition-colors">Job Board</a>
              <a href="#" className="hover:text-foreground transition-colors">Points</a>
            </nav>
            <div className="flex items-center gap-2">
              <ModeToggle />
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">Profile</button>
            </div>
          </div>
        </header>

        {/* Main Content Split View */}
        <main className="container mx-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 h-[calc(100vh-80px)]">
          {/* Left Panel: Blog List */}
          <aside className="md:col-span-4 lg:col-span-4 border-r pr-6 overflow-y-auto hidden md:block scrollbar-thin scrollbar-thumb-border">
            <BlogList />
          </aside>

          {/* Right Panel: Detail View / Router Outlet */}
          <section className="md:col-span-8 lg:col-span-8 overflow-y-auto scrollbar-thin scrollbar-thumb-border pl-2">
            <Outlet />
          </section>
        </main>
      </div>
    </ThemeProvider>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<div className="flex flex-col items-center justify-center h-full text-muted-foreground p-8 text-center"><h3 className="text-xl font-semibold mb-2">Welcome to CA Monk Blog</h3><p>Select an article from the left to start reading.</p></div>} />
        <Route path="blogs/:id" element={<BlogDetail />} />
        <Route path="create" element={<CreateBlog />} />
      </Route>
    </Routes>
  )
}

export default App
