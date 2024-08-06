import React, { Suspense, useLayoutEffect } from "react";
import {
	BrowserRouter as Router,
	Route,
	Routes,
	useLocation,
} from "react-router-dom";

// Lazy loading components
const Home = React.lazy(() => import("./components/pages/Home"));
const Services = React.lazy(() => import("./components/pages/ServicesPage"));

import "./css/animate.css";
import "./css/reset.css";
import About from "./components/pages/About";
import FAQ from "./components/pages/FAQ";
import Contact from "./components/pages/Contact";
import AdminLoginPage from "./components/pages/AdminLoginPage";
import AdminPage from "./components/pages/AdminPage";
import { AuthProvider } from "./components/auth/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Navbar from "./components/sections/Navbar";
import Footer from "./components/sections/Footer";
import Cart from "./components/cart/Cart";
import BookingPage from "./components/pages/BookingCalender";
import BookingDetailsForm from "./components/pages/BookingForm";
import BookingConfirmationPage from './components/pages/BookingConfirmationPage';
import TermsAndConditions from "./components/pages/TermsAndConditions";
import { CartProvider } from "./components/cart/CartContext";

const ScrollToTop = ({ children }) => {
	const { pathname } = useLocation();

	useLayoutEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return children || null;
};

// Component to conditionally render Navbar and Footer
const Layout = ({ children }) => {
	const location = useLocation();
	const hideHeaderFooter =
		location.pathname === "/admin" || location.pathname === "/adminpage";

	return (
		<>
			{!hideHeaderFooter && <Navbar />}
			<main>{children}</main>
			{!hideHeaderFooter && <Footer />}
		</>
	);
};

function App() {
	return (
		<Router basename="/">
			<CartProvider>
				<AuthProvider>
					<Suspense fallback={<div>Loading...</div>}>
						<ScrollToTop>
							<Routes>
								{/* Admin Login and Protected Admin Page */}
								<Route path="/admin" element={<AdminLoginPage />} />
								<Route
									path="/adminpage"
									element={<ProtectedRoute element={AdminPage} />}
								/>
								{/* Other Routes */}
								<Route
									path="/*"
									element={
										<Layout>
											<Routes>
												<Route path="/" element={<Home />} />
												<Route path="/services" element={<Services />} />
												<Route path="/about" element={<About />} />
												<Route path="/faq" element={<FAQ />} />
												<Route path="/contact" element={<Contact />} />
												<Route path="/cart" element={<Cart />} />
												<Route path="/bookings" element={<BookingPage />}></Route>
												<Route path="/form" element={<BookingDetailsForm />}></Route>
												<Route path="/booking-confirmation" element={<BookingConfirmationPage />}></Route>
												<Route path="/terms-and-conditions" element={<TermsAndConditions />}></Route>
											</Routes>
										</Layout>
									}
								/>
							</Routes>
						</ScrollToTop>
					</Suspense>
				</AuthProvider>
			</CartProvider>
		</Router>
	);
}

export default App;
