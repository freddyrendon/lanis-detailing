import Navbar from "./components/sections/Navbar";
import Home from "./components/pages/Home";
import Footer from "./components/sections/Footer";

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
