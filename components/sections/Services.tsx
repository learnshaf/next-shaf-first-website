import ServiceCard from "../ui/ServiceCard";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { services } from "@/data/services";



export default function Services(){
    return(
        <section className="py-20">
            <Container>
                <SectionTitle>Our Servics</SectionTitle>
            </Container>
            

            <div className="grid md:grid-cols-3 gap-6">

                {services.map((service) => (
                    <ServiceCard key={service.title}
                    title={service.title}
                    description={service.description}
                    icon={service.icon}/>   
                ))}

            </div>
        </section>
    );
}