import { useEffect, useState } from 'react';
import { Content, Tile, Grid, Row, Column, Loading } from 'carbon-components-react';
import '../styles/App.css';
import { formatTimestamp } from '../helpers/utils';
import { SensorData } from '../types/SensorData';
import { Navbar } from '../components/Navbar';
import { HeaderLogo } from '../components/HeaderLogo';
import { Footer } from '../components/Footer';
import { fetchSensors } from '../api/sensors';
import { useNavigate } from 'react-router-dom';
import { RoutePaths } from '../routes/paths';
import { useAppDispatch } from '../store/hooks';
import { setError as setSliceError } from '../store/authSlice';

export default function App() {
	const dispatch = useAppDispatch();
	const [rawData, setSensors] = useState<Array<SensorData>>([]);
	const data = rawData[0];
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
				<Loading withOverlay={false} description="Loading sensor data..." />
			</div>
		);
	}

	return (
		<div data-carbon-theme="g100">

			<HeaderLogo />
			<Navbar />

			<Content style={{ padding: '2rem' }}>
				<h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Live Data</h1>

				<p>Device: <strong>ESP32C6 Zero</strong></p>
				<p>Sensor: <strong>SHT40</strong></p>
				<hr style={{ marginBottom: '3rem' }} />

				<Grid>
					<Row className='sensor-row'>
						<Column sm={6} md={6} lg={6}>
							<Tile className="sensor-tile" style={{ width: '100%' }}>
								<h3>Living Room</h3>
								<p><strong>Timestamp:</strong> {formatTimestamp(data?.timestamp)}</p>
								<p><strong>Temperature:</strong> {data?.temperature} °C</p>
								<p><strong>Humidity:</strong> {data?.humidity} %</p>
							</Tile>
						</Column>
						<Column sm={6} md={6} lg={6}>
							<Tile className="sensor-tile" style={{ width: '100%' }}>
								<h3>Bed Room</h3>
								<p><strong>Timestamp:</strong> {formatTimestamp(data?.timestamp)}</p>
								<p><strong>Temperature:</strong> {data?.temperature} °C</p>
								<p><strong>Humidity:</strong> {data?.humidity} %</p>
							</Tile>
						</Column>
					</Row>
				</Grid>
			</Content>

			<Footer />
		</div>
	);
}
