import './index.css';
import Header from './components/header.jsx'
import ProductList from './components/ProductList'
function App() {
  

  return (
    <>
       <Header />
       <div className="min-h-screen bg-gray-100">
      <ProductList />
    </div>
    </>
  )
}

export default App
