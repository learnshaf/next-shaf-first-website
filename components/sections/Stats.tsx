import Card from "../ui/Card";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { stats } from "@/data/stats";
import StatsCard from "../ui/StatsCard";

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
                    <StatsCard number={item.number}
                    label={item.label} />
                ))
            }

          </div>

        </Container>

    </section>
   );
}