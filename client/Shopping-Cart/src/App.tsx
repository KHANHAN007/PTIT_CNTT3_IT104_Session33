import { Provider } from 'react-redux';
import './App.css'
import Cart from './components/Cart';
import ProductList from './components/ProductList'
import { store } from './redux/reducers';

function App() {
  return (
    <Provider store={store}>
      <div className="container">
        <div className="page-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="row">
          <ProductList />
          <Cart />
        </div>
      </div>
    </Provider>

  )
}
export default App;