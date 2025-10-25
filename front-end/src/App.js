import { Route, BrowserRouter } from "react-router-dom";
const HomeScreen = () => <div>Home</div>
const ProductScreen = () => <div>Product A</div>

    const App = () => (
      <BrowserRouter>
      <Route path='/' component={HomeScreen} exact />
      <Route path='/product/:id' component={ProductScreen} />
      </BrowserRouter>
);

export default App;
