import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function SearchResults() {
  const router = useRouter();
  const { location, specialist } = router.query;
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    if (location && specialist) {
      axios
        .get(`/api/doctors?location=${location}&specialist=${specialist}`)
        .then((res) => setDoctors(res.data));
    }
  }, [location, specialist]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Search Results</h1>
      {doctors.map((doc) => (
        <div key={doc.id} style={{ border: '1px solid #ccc', padding: 10, margin: 10 }}>
          <h3>{doc.name}</h3>
          <p>{doc.specialization} | {doc.experience} yrs</p>
          <p>{doc.location}</p>
          <p>Fee: ₹{doc.fee}</p>
          <p>Rating: {doc.rating}% ({doc.stories} stories)</p>
        </div>
      ))}
    </div>
  );
}
