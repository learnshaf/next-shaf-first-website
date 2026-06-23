import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

export default function About(){
    return (
        <Container>
            <SectionTitle>
                About Techshaf
            </SectionTitle>

            <div className="mt-10 max-w-3xl mx-auto text-center">
                <p className="text-gray-500">
                   Techshaf helps businesses build, automate and scale through modern websites, SEO, Google Maps ranking,digital marketing and AI solutions. 
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-3">

                <Card>

                    <h3 className="text-xl font-bold mb-3">Mission</h3>
                    <p className="text-gray-500">
                    Help businesses build a strong digital presence
                    through modern technology and marketing.
                    </p>

                </Card>
                <Card>
                    <h3 className="text-xl font-bold mb-3">Vision</h3>
                    <p className="text-gray-500">
                        Become a leading digitaltransformation  partner helping businesses and scale globally.
                    </p>
                </Card>
            </div>


        </Container>

    )
}