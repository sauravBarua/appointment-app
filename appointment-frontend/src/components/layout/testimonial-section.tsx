import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Alan Emerson",
    image: "/images/client.jpg",
    text:
      "Enim consequatur odio assumenda voluptas voluptatibus esse nobis officia. Magnam, aspernatur nostrum explicabo, distinctio laudantium delectus deserunt quia quidem magni corporis earum inventore totam consectetur corrupti! Corrupti, nihil sunt? Natus.",
  },
  {
    id: 2,
    name: "Alan Emerson",
    image: "/images/client.jpg",
    text:
      "Enim consequatur odio assumenda voluptas voluptatibus esse nobis officia. Magnam, aspernatur nostrum explicabo, distinctio laudantium delectus deserunt quia quidem magni corporis earum inventore totam consectetur corrupti! Corrupti, nihil sunt? Natus.",
  },
  {
    id: 3,
    name: "Alan Emerson",
    image: "/images/client.jpg",
    text:
      "Enim consequatur odio assumenda voluptas voluptatibus esse nobis officia. Magnam, aspernatur nostrum explicabo, distinctio laudantium delectus deserunt quia quidem magni corporis earum inventore totam consectetur corrupti! Corrupti, nihil sunt? Natus.",
  },
];

export function TestimonialSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Testimonial</h2>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id}>
                <Card className="border-none shadow-none">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mb-6">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="max-w-2xl mx-auto">
                      <h3 className="text-xl font-semibold mb-4">
                        {testimonial.name}
                      </h3>
                      <p className="text-muted-foreground mb-6 relative">
                        {testimonial.text}
                        <Quote className="h-8 w-8 text-muted opacity-20 absolute -bottom-6 left-0" />
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-2">
            <CarouselPrevious className="relative inset-auto h-8 w-8" />
            <CarouselNext className="relative inset-auto h-8 w-8" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
