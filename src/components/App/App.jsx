import { createBrowserRouter, RouterProvider } from 'react-router'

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
      { path: "destination", element: <Destination />, loader: ({ request }) => queryLoader(request, "name", "moon") },
      { path: "crew", element: <Crew />, loader: ({ request }) => queryLoader(request, "role", "commander") },
      { path: "technology", element: <Technology />, loader: ({ request }) => queryLoader(request, "name", "launch vehicle") }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
