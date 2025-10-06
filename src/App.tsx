import { createBrowserRouter, Outlet } from "react-router-dom";
import Header from "./components/header";
import Read from "./components/studentList";
import { Provider } from "react-redux";
import { store } from ".//app/store";
import AddPage from "./components/AddPage";
import "./App.css";

  export const router = createBrowserRouter([
    {
      path: "",
      element: <App/>,
      children : [
        {
        path : "/",
        element : <Read/>
        },
        {
        path : "/AddPage",
        element : <AddPage/>
        },
         {
        path : "/edit/:id",
        element : <AddPage/>
        }
      ]
    },
  ]);

 function App() {  
  return (
    <>
      <Provider store={store}>
          <Header/>
          <Outlet/>
      </Provider>
    </>
  );
};
export default App;
