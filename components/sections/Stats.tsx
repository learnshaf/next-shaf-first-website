import Card from "../ui/Card";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { stats } from "@/data/stats";

export default function Stats(){
   return(
    <section className="py-20">

        <Container>
            <SectionTitle>
                Why Choose Techshaf
            </SectionTitle>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 ">

            {
                stats.map((item) =>(
                    <Card key={item.label}>
                        <h3 className="text-4xl font-bold">{item.number}</h3>
                        <p className="text-gray-500 mt-2">{item.label}</p>
                    </Card>
                ))
            }

          </div>

        </Container>

    </section>
   );
}