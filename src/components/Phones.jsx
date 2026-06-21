import { Link, useLoaderData } from "react-router";

const Phones = () => {
  const phones = useLoaderData();
  return (
    <div>
      <h1>My Phones: {phones.length}</h1>
      <div>
        {phones.map((phone) => (
          <Link to={`/phone/${phone.id}`} key={phone.id}>
            {phone.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Phones;
