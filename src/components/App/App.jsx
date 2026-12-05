import { createBrowserRouter, RouterProvider } from 'react-router'

import { SpeedInsights } from "@vercel/speed-insights/react"
import { Analytics } from "@vercel/analytics/react"

import Root from "../../pages/Root"
import Homepage from "../../pages/Homepage"
import Destination from '../../pages/Destination'
import Crew from '../../pages/Crew'
import Technology from "../../pages/Technology"
import ErrorPage from '../../pages/ErrorPage'

import { loader as queryLoader } from "../../loaders/queryLoader"

const router = createBrowserRouter([
  {
    path: "/", element: <Root />, errorElement: <ErrorPage />, children: [
      { index: true, element: <Homepage /> },
      { path: "destinations", element: <Destination />, loader: ({ request }) => queryLoader(request, "name", "moon") },
      { path: "crews", element: <Crew />, loader: ({ request }) => queryLoader(request, "role", "commander") },
      { path: "technologies", element: <Technology />, loader: ({ request }) => queryLoader(request, "name", "launch vehicle") }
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
