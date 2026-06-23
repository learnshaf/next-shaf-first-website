import Card from "./Card";

type ServiceCardProps = {
    title: string;
    description: string;
    icon: string;
};

export default function ServiceCard({title, description, icon, }: ServiceCardProps){
   return(
    <Card>
      <div className="text-4xl mb-4">{icon}
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-gray-500">{description}</p>
    </Card>
   );
}