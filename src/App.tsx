import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import AdminBookingsPage from './pages/AdminBookingsPage';
import './App.css'
import Header from './components/headers/Header';
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
     <Header/>
     <main className="container mx-auto px-4 py-6">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/admin/bookings" element={<AdminBookingsPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
     </main>
    <Footer />
    </>
  )
}

export default App
