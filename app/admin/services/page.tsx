'use server';
import { GetService } from "@/services/service";
import FormAddService from "./formAdd";
import Link from "next/link";

const ServicesPage = async() => {
    const { data } = await GetService();
    console.log(data);
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Services</h1>
            <p>Manage your services here.</p>
            <FormAddService label="Add Service" className="bg-blue-500 text-white p-2 rounded-md p-2" />
            <div className="grid grid-cols-5 gap-4  mt-4">
                {data && data.map((service) => (
                    <div key={service.id} className="border border-gray-300 rounded-md p-4">
                        <h2 className="text-lg font-semibold mb-2">{service.name}</h2>
                        <p>Min Usage: {service.min_usage}</p>
                        <p>Max Usage: {service.max_usage}</p>
                        <p>Price: ${service.price}</p>
                    </div>
                ))}
            </div>
        </div>
        
    )
}

export default ServicesPage