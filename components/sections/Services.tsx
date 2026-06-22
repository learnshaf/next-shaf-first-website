import ServiceCard from "../ui/ServiceCard";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const services = [
    {
        title: "Website Development",
        description: "Modern Websites for Business." ,
    },
    {
        title: "SEO Services",
        description: "Improve Search Ranking and Traffic" ,
    },
    {
        title: "Google Map Ranking",
        description: "Rank Higher in Local Search results" ,
    },
];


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
                    description={service.description}/>   
                ))}

            </div>
        </section>
    );
}