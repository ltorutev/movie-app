
import { Layout} from "antd";
import {
    BrowserRouter,
    Switch,
    Route
} from 'react-router-dom';
import MenuTop from './components/Menu'

// Pages
import Home from './pages/home'
import NewMovies from './pages/new-movies'
import PopularMovies from './pages/popular-movies'
import Search from './pages/search'
import Movie from './pages/movie'
import NotFound from './pages/not-dound'

function App() {
    const { Header, Content} = Layout;
  return (
    <Layout>
            <BrowserRouter>
                <Header>
                    <MenuTop/>
                </Header>
                <Content>
                    <Switch>
                        <Route path="/" exact={true}>
                            <Home/>
                        </Route>
                        <Route path="/new-movies" exact={true}>
                            <NewMovies/>
                        </Route>
                        <Route path="/popular-movies" exact={true}>
                            <PopularMovies/>
                        </Route>
                        <Route path="/search" exact={true}>
                            <Search/>
                        </Route>
                        <Route path="/movie/:id" exact={true}>
                            <Movie/>
                        </Route>
                        <Route path="*" >
                            <NotFound/>
                        </Route>
                    </Switch>
                </Content>
            </BrowserRouter>
    </Layout>
  );
}



export default App;
