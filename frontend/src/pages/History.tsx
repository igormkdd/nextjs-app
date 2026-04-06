import { useEffect, useState } from 'react';
import '../styles/App.css';
import { Navbar } from '../components/Navbar';
import { HeaderLogo } from '../components/HeaderLogo';
import { Table, TableBody, TableCell, TableRow, Loading } from 'carbon-components-react';
import { SensorData } from '../types/SensorData';
import { Footer } from '../components/Footer';
import { fetchSensors } from '../api/sensors';
import { formatTimestamp } from '../helpers/utils';
import { useNavigate } from 'react-router-dom';
import { RoutePaths } from '../routes/paths';
import { useAppDispatch } from '../store/hooks';
import { setError as setSliceError } from '../store/authSlice';

function History() {
	const dispatch = useAppDispatch();
	const [data, setSensors] = useState<Array<SensorData>>([]);
	const [loading, setLoading] = useState(true);
	const navigate = useNavigate();

	useEffect(() => {
		fetchSensors()
			.then(setSensors)
			.catch((err) => {
				console.error('Error: ', err.message);
				dispatch(setSliceError(err.message));
				// Redirect to Home on backend error
				navigate(RoutePaths.HOME);
			})
			.finally(() => setLoading(false));
	}, [navigate, dispatch]);

	// Show everything until the loading is completed
	if (loading) {
		return (
			<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
				<Loading withOverlay={false} description="Loading history data..." small={false} />
			</div>
		);
	}

	return (
		<div data-carbon-theme="g100">

			<HeaderLogo />
			<Navbar />

			<div>
				<p>Last 100 results:</p>

				<Table>
					<TableBody>
						<TableRow key="header">
							<TableCell><strong>Timestamp</strong></TableCell>
							<TableCell><strong>Temperature</strong></TableCell>
							<TableCell><strong>Humidity</strong></TableCell>
						</TableRow>
						{data.map(record => (
							<TableRow key={record.timestamp}>
								<TableCell>{formatTimestamp(record.timestamp)}</TableCell>
								<TableCell>{record.temperature}°C</TableCell>
								<TableCell>{record.humidity}%</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			<Footer />
		</div>
	);
}

export default History;
