import { createBrowserRouter, RouterProvider } from 'react-router'

import Root from "../../pages/Root"
import Homepage from "../../pages/Homepage"
import Destination from '../../pages/Destination'
import Crew from '../../pages/Crew'

import { loader as destinationLoader } from "../../loaders/destinationLoader"

const router = createBrowserRouter([
  {
    path: "/", element: <Root />, children: [
      { index: true, element: <Homepage /> },
      { path: "destinations", element: <Destination />, loader: destinationLoader },
      {path: "crews", element: <Crew />}
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
