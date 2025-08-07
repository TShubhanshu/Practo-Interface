const doctors = require('../data/doctors.json');

exports.getDoctors = (req, res) => {
  const { location, specialist, sortBy } = req.query;
  let results = [...doctors];

  if (location) {
    results = results.filter(doc => doc.location.toLowerCase().includes(location.toLowerCase()));
  }

  if (specialist) {
    results = results.filter(doc => doc.specialization.toLowerCase().includes(specialist.toLowerCase()));
  }

  if (sortBy === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'experience') {
    results.sort((a, b) => b.experience - a.experience);
  }

  res.json(results);
};
