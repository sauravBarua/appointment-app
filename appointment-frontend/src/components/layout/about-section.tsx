import Image from "next/image";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px]">
            <Image
              src="/images/about-img.jpg"
              alt="About Orthoc"
              fill
              className="object-cover rounded-lg shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6">
              About <span className="text-primary">Us</span>
            </h2>
            <p className="text-muted-foreground mb-6">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don&apos;t look even
              slightly believable. If you are going to use a passage of Lorem
              Ipsum, you need to be sure there isn&apos;t anything embarrassing
              hidden in the middle of text. All
            </p>
            <Button variant="link" className="p-0 text-primary font-semibold">
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
