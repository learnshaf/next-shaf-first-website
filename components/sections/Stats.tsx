import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

export default function Stats(){
   return(
    <section className="py-20">

        <Container>
            <SectionTitle>
                Why Choose Techshaf
            </SectionTitle>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 ">

            {/* Grid 1 */}
            <div>
                <h3 className="text-4xl font-bold">100+</h3>
                <p>Project Completed</p>
            </div>

            {/* Grid 2 */}

            <div>
                <h3 className="text-4xl font-bold">50+</h3>
                <p>Happy Clients</p>
            </div>

            {/* Grid 3 */}

            <div>
                <h3 className="text-4xl font-bold">5+</h3>
                <p>Years Experience</p>
            </div>

            {/* Grid 4 */}

            <div>
                <h3 className="text-4xl font-bold">24/7</h3>
                <p>Support</p>
            </div>

          </div>

        </Container>

    </section>
   );
}