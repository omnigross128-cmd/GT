import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Our Services</h1>
      {services.map(service => (
        <div key={service.id}>
          <h3>{service.title}</h3>
          <p>{service.short_description}</p>
          <Link to={`/services/${service.id}`}>Read More</Link>
        </div>
      ))}
    </div>
  );
}
