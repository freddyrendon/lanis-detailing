import React, { Suspense, useLayoutEffect } from "react";
import {
	BrowserRouter as Router,
	Route,
	Routes,
	useLocation,
} from "react-router-dom";

// Lazy loading components
const Home = React.lazy(() => import("./pages/Home/Home"));
const Services = React.lazy(() => import("./pages/Services/ServicesPage"));

import AboutUsPage from "./pages/AboutUs/AboutUsPage";
import FAQPage from "./pages/FAQ/FAQPage";
import ContactPage from "./pages/ContactUs/ContactPage";
import AdminLoginPage from "./pages/Admin/AdminLoginPage";
import AdminPage from "./pages/Admin/AdminPage";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";
import Cart from "./sections/CartModal";
import BookingCalendar from "./pages/BookingCalendar/BookingCalendar";
import BookingForm from "./pages/BookingForm/BookingForm";
import BookingConfirmationPage from "./pages/BookingConfirmation/BookingConfirmationPage";
import TermsAndConditions from "./pages/T&C/TermsAndConditions";
import { CartProvider } from "./context/CartContext";
import LoadingSpinner from "./components/shared-components/LoadingSpinner/LoadingSpinner";

import "./styles/reset.css";
import "./styles/animate.css";
import "./styles/general.css";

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
					<Suspense fallback={<LoadingSpinner />}>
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
												<Route path="/about" element={<AboutUsPage />} />
												<Route path="/faq" element={<FAQPage />} />
												<Route path="/contact" element={<ContactPage />} />
												<Route path="/cart" element={<Cart />} />
												<Route
													path="/bookings"
													element={<BookingCalendar />}></Route>
												<Route path="/form" element={<BookingForm />}></Route>
												<Route
													path="/booking-confirmation"
													element={<BookingConfirmationPage />}></Route>
												<Route
													path="/terms-and-conditions"
													element={<TermsAndConditions />}></Route>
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
