const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const doctors = [
  {
    id: 1,
    name: "Aesthetic Heart Dermatology & Cardiology Clinic",
    specialty: "Dermatologist",
    experience: "11 - 13 years",
    location: "Jayanagar",
    fees: 800,
    rating: 97,
    stories: 159,
    imageUrl: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: 2,
    name: "Dr. Sheelavathi Natraj",
    specialty: "Dermatologist",
    experience: "21 years",
    location: "JP Nagar, Bangalore",
    fees: 800,
    rating: 94,
    stories: 1506,
    imageUrl: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    name: "Dr. Ramesh",
    specialty: "Dentist",
    experience: "15 years",
    location: "MG Road, Bangalore",
    fees: 500,
    rating: 92,
    stories: 230,
    imageUrl: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    name: "Dr. Dent Hical",
    specialty: "Dentist",
    experience: "25 Years",
    location: "Bandra West",
    fees: 2000,
    rating: 98,
    stories: 477,
    imageUrl: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: 5,
    name: "Dr. Reshma Phulwar",
    specialty: "Dentist",
    experience: "29 Years",
    location: "Mumbai",
    fees: 550,
    rating: 95,
    stories: 98,
    imageUrl: "https://imagesx.practo.com/providers/dr-reshma-phulwar-dentist-mumbai-31fb088e-24eb-415e-a4d7-83394192c9c8.jpg?i_type=t_70x70",
  },
  {
    id: 6,
    name: "Dr. Manish Kachhara",
    specialty: "Dentist",
    experience: "23 Years",
    location: "Mumbai",
    fees: 500,
    rating: 99,
    stories: 396,
    imageUrl: "https://imagesx.practo.com/providers/dr-manish-kachhara-dentist-mumbai-d9609cad-2b2b-4c43-9f7a-b61baa5721df.jpg?i_type=t_70x70",
  },
];

app.get("/api/doctors/search", (req, res) => {
  const { specialty, location} = req.query;

  let filteredDoctors = doctors;

  // Step 1: Apply Filters
  if (specialty) {
    filteredDoctors = filteredDoctors.filter((doc) =>
      doc.specialty.toLowerCase().includes(specialty.toLowerCase())
    );
  }

  if (location) {
    filteredDoctors = filteredDoctors.filter((doc) =>
      doc.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  // Step 3: Handle No Results
  if (filteredDoctors.length === 0) {
    return res.status(404).json({ message: "No doctors found matching your criteria" });
  }

  res.json(filteredDoctors);
});

// Existing routes
app.get("/api/doctors", (req, res) => {
  res.json(doctors);
});

app.get("/api/doctor/:id", (req, res) => {
  const doctor = doctors.find((doc) => doc.id === parseInt(req.params.id));
  if (!doctor) return res.status(404).send("Doctor not found");
  res.json(doctor);
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});