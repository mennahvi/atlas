import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import NotFound from './pages/NotFound';
import DestinationDetails from './pages/DestinationDetails';
import SearchResults from './pages/SearchResults';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/destinations", element: <Destinations /> },
            { path: "*", element: <NotFound /> },
            { path: "/destinations/:id", element: <DestinationDetails /> },
            { path: "/search", element: <SearchResults /> },
        ],
    },
]);