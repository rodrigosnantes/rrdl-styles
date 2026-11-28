import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Route, Routes } from "react-router"
import { MDXProvider } from "@mdx-js/react"
import { ThemeProvider, Toaster, TooltipProvider } from "rrdl-styles"

import "./styles.css"
import { SiteLayout } from "./components/layout"
import { Home } from "./components/home"
import { ComponentsIndex } from "./components/components-index"
import { DocPage } from "./components/doc-page"
import { NotFound } from "./components/not-found"
import { mdxComponents } from "./components/mdx-components"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="rrdl-docs-theme">
      <TooltipProvider>
        <MDXProvider components={mdxComponents}>
          <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route index element={<Home />} />
                <Route path="componentes" element={<ComponentsIndex />} />
                <Route path="guia/*" element={<DocPage />} />
                <Route path="componentes/*" element={<DocPage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </MDXProvider>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)
