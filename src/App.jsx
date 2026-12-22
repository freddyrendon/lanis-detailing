import React, { Suspense, useLayoutEffect } from "react";
import {
	BrowserRouter as Router,
	Route,
	Routes,
	useLocation,
} from "react-router-dom";

// Each page is its own chunk, loaded when its route is visited
const Home = React.lazy(() => import("./pages/Home/Home"));
const Services = React.lazy(() => import("./pages/Services/ServicesPage"));
const AboutUsPage = React.lazy(() => import("./pages/AboutUs/AboutUsPage"));
const FAQPage = React.lazy(() => import("./pages/FAQ/FAQPage"));
const ContactPage = React.lazy(() => import("./pages/ContactUs/ContactPage"));
const Cart = React.lazy(() => import("./sections/CartModal"));
const BookingCalendar = React.lazy(() =>
	import("./pages/BookingCalendar/BookingCalendar")
);
const BookingForm = React.lazy(() => import("./pages/BookingForm/BookingForm"));
const BookingConfirmationPage = React.lazy(() =>
	import("./pages/BookingConfirmation/BookingConfirmationPage")
);
const TermsAndConditions = React.lazy(() =>
	import("./pages/T&C/TermsAndConditions")
);

import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";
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

// Wraps every page with the Navbar and Footer
const Layout = ({ children }) => (
	<>
		<Navbar />
		<main>{children}</main>
		<Footer />
	</>
);

function App() {
	return (
		<Router basename="/">
			<CartProvider>
					<Suspense fallback={<LoadingSpinner />}>
						<ScrollToTop>
							<Routes>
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
			</CartProvider>
		</Router>
	);
}

export default App;
