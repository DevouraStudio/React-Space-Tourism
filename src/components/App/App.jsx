import { createBrowserRouter, RouterProvider } from "react-router"

import { SpeedInsights } from "@vercel/speed-insights/react"
import { Analytics } from "@vercel/analytics/react"

import Root from "../../pages/Root"
// import Homepage from "../../pages/Homepage"
// import Destination from '../../pages/Destination'
// import Crew from '../../pages/Crew'
// import Technology from "../../pages/Technology"
import ErrorPage from "../../pages/ErrorPage"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        lazy: () => import("../../pages/Homepage").then(component => {
          return {
            Component: component.default
          }
        }
        )
      },
      {
        path: "destination",
        lazy: async () => {
          const [component, loader] = await Promise.all([
            import("../../pages/Destination"),
            import("../../loaders/queryLoader")
          ])

          return {
            Component: component.default,
            loader: ({ request }) => loader.loader(request, "name", "moon")
          }
        }
      },
      {
        path: "crew",
        lazy: async () => {
          const [component, loader] = await Promise.all([
            import("../../pages/Crew"),
            import("../../loaders/queryLoader")
          ])

          return {
            Component: component.default,
            loader: ({ request }) => loader.loader(request, "role", "commander")
          }
        }
      },
      {
        path: "technology",
        lazy: async () => {
          const [component, loader] = await Promise.all([
            import("../../pages/Technology"),
            import("../../loaders/queryLoader")
          ])

          return {
            Component: component.default,
            loader: ({ request }) => loader.loader(request, "name", "launch vehicle")
          }
        }
      }
    ]
  }
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <SpeedInsights />
      <Analytics />
    </>
  )
}

export default App