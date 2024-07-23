// import React from "react";
// import { BrowserRouter as Router, Route, withRouter } from "react-router-dom";

// // Home
// const Home = React.lazy(() => import("./components/pages/Home"));
// const Services = React.lazy(() => import("./components/pages/Services"));

// import "./css/animate.css";

// const ScrollToTop = withRouter(({ children, location: { pathname } }) => {
// 	useLayoutEffect(() => {
// 		window.scrollTo(0, 0);
// 	}, [pathname]);

// 	return children || null;
// });

// function App() {
// 	return (
// 		<Router basename={"/"}>
// 			<Suspense fallback={<div></div>}>
// 				<ScrollToTop>
// 					{/* Home */}
// 					<Route exact path="/" component={Home} />

// 					{/* Services */}
// 					<Route exact path="/services" component={Services} />
// 					{/* Cart */}
// 					{/* <Route exact path="/cart" component={Cart} /> */}

// 					{/* Checkout */}
// 					{/* <Route exact path="/checkout" component={Checkout} /> */}

// 					{/* Contact */}
// 					{/* <Route exact path="/contact" component={Contact} /> */}
// 				</ScrollToTop>
// 			</Suspense>
// 		</Router>
// 	);
// }

// export default App;

import React, { Suspense, useLayoutEffect } from "react";
import {
	BrowserRouter as Router,
	Route,
	Routes,
	useLocation,
} from "react-router-dom";

// Lazy loading components
const Home = React.lazy(() => import("./components/pages/Home"));
const Services = React.lazy(() => import("./components/pages/Services"));

import "./css/animate.css";
import About from "./components/pages/About";
import FAQ from "./components/pages/FAQ"
import Contact from "./components/pages/Contact"
import AdminLoginPage from "./components/pages/AdminLoginPage";
import AdminPage from "./components/pages/AdminPage";

const ScrollToTop = ({ children }) => {
	const { pathname } = useLocation();

	useLayoutEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return children || null;
};

function App() {
	//// navbar and footer on everypage
	return (
		<Router basename="/">
			<Suspense fallback={<div>Loading...</div>}>
				<ScrollToTop>
					<Routes>
						{/* Home */}
						<Route path="/" element={<Home />} />
						{/* Services */}
						<Route path="/services" element={<Services />} />
						{/* { About } */}
						<Route path="/about" element={<About />} />
						{/* { FAQ } */}
						<Route path="/faq" element={<FAQ />} />
						{/* { contact } */}
						<Route path="/contact" element={<Contact />} />
							{/* { admin } */}
						<Route path="/admin" element={<AdminLoginPage />} />
							{/* { adminpage } */}
						<Route path="/adminpage" element={<AdminPage />} />
						{/* Cart */}
						{/* <Route path="/cart" element={<Cart />} /> */}
						{/* Checkout */}
						{/* <Route path="/checkout" element={<Checkout />} /> */}
						{/* Contact */}
						{/* <Route path="/contact" element={<Contact />} /> */}
					</Routes>
				</ScrollToTop>
			</Suspense>
		</Router>
	);
}

export default App;
