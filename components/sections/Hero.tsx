import Button from "../ui/Button"
import Container from "../ui/Container"
import Image from "next/image"

export default function Hero() {
    return(
        <section className="py-24 ">
        
        <Container>
          
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* right Content */}
            <div>

              <h1 className="text-4xl font-bold md:text-6xl py-5">Build. Automate. <span className="text-sky-600">Scale. </span></h1>
              <p className="text-gray-500 ">Website Development, Ranking, Digital Marketing, SEO</p>

              <div className="flex gap-2 mt-3">
                <Button>Get Free Audit</Button>
                <Button variant="outline">Contact us </Button>
              </div>

              <div className="mt-6 flex gap-4 text-sm text-gray-500">
                <span>✓ 100+ Projects</span>
                <span>✓ 50+ Clients</span>
                <span>✓ Since 2021</span>
              </div>

            </div>

             {/* Left Image */}
            <div className="bg-white">
               <Image 
               src="/next.svg"
               alt="next"
               width={400}
               height={400}
               />
            </div>

            </div>

          
          </Container>
          
        </section>
    )
}