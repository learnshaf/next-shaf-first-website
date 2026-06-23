type StatsCardProps = {
    number: string;
    label: string;
}

export default function StatsCard({number, label}:StatsCardProps){

    return(
        <div className="border rounded-lg p-6 text-center shadow-sm">
          <h3 className="text-4xl font-bold">{number}</h3>
          <p className="text-gray-500 mt-2">{label}</p>  
        </div>
    );


}