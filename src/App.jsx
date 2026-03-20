
import About from "./Components/About";
import { createBrowserRouter,RouterProvider} from "react-router-dom";
import Body from "./Components/body";
import Applayout from "./Layout/Applayout";
import Contact from "./Components/Contact";
import Cart from "./Components/Cart";
import Restmenu from "./Components/Restmenu";


const App = () => {
  
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Applayout/>,
    children: [
      {
        path: "/",
        element: <Body />
      },
      {
        path: "/About",
        element: <About />,
      },
      {
        path: "/Contact",
        element: <Contact />,
      },
      {
        path: "/Cart",
        element: <Cart />,
      },
      {
        path: "/Restmenu/:resID",
        element: <Restmenu/>,
      },
    ],
    errorElement: <Error />,
  },
]);
  return (
   <RouterProvider router={appRouter}/>
  );
};
export default App

