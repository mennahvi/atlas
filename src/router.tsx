import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import NotFound from './pages/NotFound';
import DestinationDetails from './pages/DestinationDetails';
import SearchResults from './pages/SearchResults';
import HotelDetails from './pages/HotelDetails';
import BookingPage from './pages/BookingPage';
import Wishlist from './pages/Wishlist';
import SignIn from './pages/SignIn';
import MyBookings from './pages/MyBookings';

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
            { path: "/hotels/:id", element: <HotelDetails /> },
            { path: "/booking", element: <BookingPage /> },
            { path: "/wishlist", element: <Wishlist /> },
            { path: "/signin", element: <SignIn /> },
            { path: "/my-bookings", element: <MyBookings /> },
        ],
    },
]);