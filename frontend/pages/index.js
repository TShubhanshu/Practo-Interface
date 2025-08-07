import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const [location, setLocation] = useState('');
  const [specialist, setSpecialist] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    router.push(`/search?location=${location}&specialist=${specialist}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Find and Book</h1>
      <input
        placeholder="Enter location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <input
        placeholder="Enter specialist"
        value={specialist}
        onChange={(e) => setSpecialist(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}
