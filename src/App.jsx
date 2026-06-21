import ShopFunctional from './components/ShopFunctional';
import ShopClass from './components/ShopClass';
import Calendar from './components/Calendar';
import './App.css';

function App() {
  return (
    <div className="app">
      <ShopFunctional />
      <hr />
      <ShopClass />
      <hr />
      <Calendar />
    </div>
  );
}

export default App;