
import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import{BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import Signup from './ components/Signup';
import Signin from './ components/Signin';
import Addproducts from './ components/Addproducts';
import Getproducts from './ components/Getproducts';
import Makepayment from './ components/Makepayment';



function App() {
  return (
    <BrowserRouter>
        <div className="App">
      <header className="App-header">
       <h1>Sokogarden - Buy & Sell</h1> 
      </header>

      {/* navigations links or buttons  */}
       <nav className='mt-3'>
        <Link  to = "/"className='p-2 btn btn-dark text-light'>Home</Link> |{ " "}
        
        <Link to = "/signin" className='p-2 btn btn-dark text-light'>Sign In</Link> |{ " "}
        <Link to = "/signup" className='p-2 btn btn-dark text-light'>Sign Up</Link> | { " "}
        <Link to = "/addproducts"className='p-2 btn btn-dark text-light'>Add Products</Link> 

      </nav>




      {/* Routes */}
      <Routes>
        {/* Home - Getproducts elements */}
        <Route path='/' element = {<Getproducts/>}/>
        {/* /-symbolizes the default page or first page or component loaded when the app is launched(root of our app) */}
        <Route path='/signup' element = {<Signup/>}/>
        <Route path='/signin' element = {<Signin/>}/>
        <Route path='/addproducts' element = {<Addproducts/>}/>
        <Route path='/makepayment' element = {<Makepayment/>}/>
      </Routes>
      
     


    </div>
    </BrowserRouter>
  );
};

export default App;
