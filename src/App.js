import { useEffect, useState } from 'react';
import './App.css';
import useFetch from './hooks/useFetch';
import { ToastContainer } from 'react-toastify';

function App() {
  const [products, setProducts] = useState([])
  const [productName, setProductName] = useState('')

  const { data, loading, error } = useFetch('https://dummyjson.com/productsdsda')

  useEffect(() => {
    setProducts(data?.products)
  }, [data])

  if (loading) return <div className='loader'></div>
  if (products?.length === 0 ) return <div>There is no products</div>

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnHover
        theme="light"
      />
      <div>
        <input value={productName} onChange={(e) => setProductName(e.target.value)} type='text' placeholder='add new product' />
      </div>
      <div className='App'>
        {
          products?.map(item => {
            return (
              <div key={item.id} className='card'>
                <img className='card-img' src={item.thumbnail} />
                <p>{item.title}</p>
                <span>{item.description}</span>
              </div>
            )
          })
        }
      </div>
    </div>
  );
}

export default App;
