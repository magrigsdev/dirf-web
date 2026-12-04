import { services } from '../data/services';
export default function Services() {


    return (
        <section>
            <h2>Nos Services</h2>
            {services.map((service) => (
                <article key={service.id}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                </article>
            ))}
        </section>
    )
}