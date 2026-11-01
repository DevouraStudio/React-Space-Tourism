import { createBrowserRouter, RouterProvider } from 'react-router'

import Root from "../../pages/Root"

const router = createBrowserRouter([
    {path: "/", element: <Root />, children: []}
  ])

function App() {
  return <RouterProvider router={router} />
}

export default App
