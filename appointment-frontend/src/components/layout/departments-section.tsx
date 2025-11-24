import Image from "next/image";
import { Button } from "@/components/ui/button";

const departments = [
  {
    id: 1,
    name: "Cardiology",
    image: "/images/s1.png",
    description:
      "Fact that a reader will be distracted by the readable page when looking at its layout.",
  },
  {
    id: 2,
    name: "Diagnosis",
    image: "/images/s2.png",
    description:
      "Fact that a reader will be distracted by the readable page when looking at its layout.",
  },
  {
    id: 3,
    name: "Surgery",
    image: "/images/s3.png",
    description:
      "Fact that a reader will be distracted by the readable page when looking at its layout.",
  },
  {
    id: 4,
    name: "First Aid",
    image: "/images/s4.png",
    description:
      "Fact that a reader will be distracted by the readable page when looking at its layout.",
  },
];

export function DepartmentsSection() {
  return (
    <section className="pt-20 pb-20  bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Our Departments
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Asperiores sunt consectetur impedit nulla molestiae delectus
            repellat laborum dolores doloremque accusantium
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-gray-50 p-8 rounded-lg text-center transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-lg group"
            >
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-teal-100 group-hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors duration-300 p-3">
                  <Image
                    src={dept.image}
                    alt={dept.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain group-hover:brightness-0 group-hover:invert transition-all duration-300"
                  />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {dept.name}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {dept.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
            View All Departments
          </Button>
        </div>
      </div>
    </section>
  );
}
