import { useState } from 'react';
import TrainCard from '../components/TrainCard';

const dummyTrains = [
  { id: 1, name: 'Mumbai Express', source: 'Mumbai', destination: 'Pune', time: '08:00 AM', seats: 10 },
  { id: 2, name: 'Deccan Queen', source: 'Pune', destination: 'Mumbai', time: '10:00 AM', seats: 5 },
];

const Search = () => {
  const [trains] = useState(dummyTrains);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">Available Trains</h2>
      {trains.map(train => (
        <TrainCard key={train.id} train={train} />
      ))}
    </div>
  );
};

export default Search;
