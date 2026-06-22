import Button from "../ui/Button"
import Container from "../ui/Container"

export default function Hero() {
    return(
        <section className="py-24 px-6">
        
        <Container>
          
          
            <h1 className="text-5xl md:text-6xl font-bold">
              Build. Automate. Scale. 
            </h1>

            <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
              Website Development, SEO, Digital Marketing, Google Map Optimization and AI solutions. 
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Button > Get Free Audit </Button>
              <Button  variant="outline">View Services</Button>

            </div>

          
          </Container>
          
        </section>
    )
}