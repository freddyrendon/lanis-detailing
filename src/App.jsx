import Navbar from "./components/sections/Navbar";
import Home from "./components/pages/Home";
import Footer from "./components/sections/Footer";
import StandOut from "./components/sections/StandOut";
import "./css/frontend-lite.min.css";
import "./css/general.css";
import "./css/navbar.css";
import "./css/elementor-post-3.css";
import "./css/ekit-widget-styles.css";
import "./css/animate.css";

function App() {
	return (
		<div>
			<Navbar />
			<Home />
			<StandOut />
			<Footer />
		</div>
	);
}

export default App;
