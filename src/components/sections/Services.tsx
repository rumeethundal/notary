import "./Services.css";

const Services = () => {
  return (
    <section className="services-container">
      <h2 className="services-title">Our Services</h2>

      <div className="services-list">
        <Service
          title="General Notary"
          description="Our general notary service allows you to notarize documents such as 
            affidavits, powers of attorney, and sworn statements at your convenience."
        />

        <Service
          title="Loan Signing Services"
          description="Our loan signing service provides professional assistance with real
            estate and loan documents, ensuring signings are completed
            accurately and efficiently."
        />

        <Service
          title="Apostille Services"
          description="Our apostille service assists with preparing and processing
            documents for international use, helping ensure they meet required
            certification standards."
        />
      </div>
    </section>
  );
};

const Service = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div className="service">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Services;