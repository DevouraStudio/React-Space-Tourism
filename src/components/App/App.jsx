import { createBrowserRouter, RouterProvider } from 'react-router'

import Root from "../../pages/Root"

import Homepage from "../../pages/Homepage"

const router = createBrowserRouter([
  {
    path: "/", element: <Root />, children: [
      { index: true, element: <Homepage /> }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
