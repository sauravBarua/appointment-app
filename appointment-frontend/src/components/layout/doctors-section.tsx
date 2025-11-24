import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Youtube, Linkedin } from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Elina Josh",
    role: "Doctor",
    image: "/images/d1.jpg",
  },
  {
    id: 2,
    name: "Adam View",
    role: "Doctor",
    image: "/images/d2.jpg",
  },
  {
    id: 3,
    name: "Mia Mike",
    role: "Doctor",
    image: "/images/d3.jpg",
  },
];

export function DoctorsSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Doctors</h2>
          <p className="max-w-3xl mx-auto text-muted-foreground">
            Incilint sapiente illo quo praesentium officiis laudantium nostrum,
            ad adipisci cupiditate sit, quisquam aliquid. Officiis laudantium
            fuga ad voluptas aspernatur error fugiat quos facilis saepe quas
            fugit, beatae id quisquam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="overflow-hidden border-none shadow-md hover:shadow-lg transition-all group"
            >
              <CardContent className="p-0">
                {" "}
                <div className="relative h-80">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center gap-4">
                    <div className="flex gap-3">
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full bg-teal-600 border-teal-600 text-white hover:text-white hover:bg-teal-700 border-opacity-50"
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full bg-teal-600 border-teal-600 text-white hover:text-white hover:bg-teal-700 border-opacity-50"
                      >
                        <Twitter className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full bg-teal-600 border-teal-600 text-white hover:text-white hover:bg-teal-700 border-opacity-50"
                      >
                        <Youtube className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full bg-teal-600 border-teal-600 text-white hover:text-white hover:bg-teal-700 border-opacity-50"
                      >
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold">{doctor.name}</h3>
                  <p className="text-muted-foreground">{doctor.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Button
            variant="outline"
            className="rounded-full px-8 bg-teal-600 border-teal-600 text-white hover:bg-teal-700 hover:text-white"
          >
            View All
          </Button>
        </div>
      </div>
    </section>
  );
}
