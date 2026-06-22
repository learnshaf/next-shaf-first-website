import Card from "./Card";

type ServiceCardProps = {
    title: string;
    description: string;
};

export default function ServiceCard({title, description,}: ServiceCardProps){
   return(
    <Card>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-gray-500">{description}</p>
    </Card>
   );
}