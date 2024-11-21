import LoadingSpinner from "components/shared-components/LoadingSpinner/LoadingSpinner";
import React, { useState, useEffect } from "react";

const CarSelection = ({ onChange }) => {
	const [year, setYear] = useState("");
	const [make, setMake] = useState("");
	const [model, setModel] = useState("");
	const [makes, setMakes] = useState([]);
	const [models, setModels] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const years = Array.from(
		{ length: new Date().getFullYear() - 1979 },
		(_, i) => 1980 + i
	);

	useEffect(() => {
		const fetchMakes = async () => {
			try {
				const response = await fetch(
					"https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json"
				);
				if (!response.ok) {
					throw new Error("Network response was not ok");
				}
				const data = await response.json();
				setMakes(data.Results);
				setLoading(false);
				// console.log("make",data.Results);
			} catch (error) {
				setError(error);
				setLoading(false);
			}
		};

		fetchMakes();
	}, []);

	useEffect(() => {
		if (make) {
			const fetchModels = async () => {
				try {
					const response = await fetch(
						`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/${make}?format=json`
					);
					if (!response.ok) {
						throw new Error("Network response was not ok");
					}
					const data = await response.json();
					// Sort models alphabetically by Model_Name
					const sortedModels = data.Results.sort((a, b) =>
						a.Model_Name.localeCompare(b.Model_Name)
					);

					setModels(sortedModels);
				} catch (error) {
					setError(error);
				}
			};

			fetchModels();
		} else {
			setModels([]);
		}
	}, [make]);

	useEffect(() => {
		onChange({ year, make, model });
	}, [year, make, model, onChange]);

	if (loading) return <LoadingSpinner />;
	if (error) return <p>Error loading car data: {error.message}</p>;

	return (
		<div className="car-selection">
			<div className="form-group">
				<label>Year *</label>
				<select value={year} onChange={(e) => setYear(e.target.value)} required>
					<option value="">Select Year</option>
					{years.map((year) => (
						<option key={year} value={year}>
							{year}
						</option>
					))}
				</select>
			</div>

			<div className="form-group">
				<label>Make *</label>
				<select value={make} onChange={(e) => setMake(e.target.value)} required>
					<option value="">Select Make</option>
					{makes.map((make) => (
						<option key={make.MakeId} value={make.MakeName}>
							{make.MakeName}
						</option>
					))}
				</select>
			</div>

			<div className="form-group">
				<label>Model *</label>
				<select
					value={model}
					onChange={(e) => setModel(e.target.value)}
					required
					disabled={!make}>
					<option value="">Select Model</option>
					{models.map((model) => (
						<option key={model.Model_ID} value={model.Model_Name}>
							{model.Model_Name}
						</option>
					))}
				</select>
			</div>
		</div>
	);
};

export default CarSelection;
