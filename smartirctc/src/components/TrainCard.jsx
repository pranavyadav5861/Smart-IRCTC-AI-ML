import React from 'react';
import { Link } from 'react-router-dom';

const TrainCard = ({ train }) => (
  <div className="bg-white shadow-md p-4 rounded-md mb-4">
    <h3 className="text-lg font-semibold">{train.name}</h3>
    <p className="text-gray-600">From: {train.source} → To: {train.destination}</p>
    <p className="text-sm text-gray-500">Time: {train.time} | Seats: {train.seats}</p>
    <Link
      to={`/book/${train.id}`}
      className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      Book Now
    </Link>
  </div>
);

export default TrainCard;
