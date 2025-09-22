import Image from "next/image";

const certificates = [
  {
    src: "https://i.imgur.com/i8QnvPJ.jpg",
    alt: "Certificado 1",
    hint: "certificate document"
  },
  {
    src: "https://i.imgur.com/JcKEI0r.jpg",
    alt: "Certificado 2",
    hint: "certificate document"
  },
  {
    src: "https://i.imgur.com/xppXAl9.jpg",
    alt: "Certificado 3",
    hint: "certificate document"
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-12">
            Presença na Mídia
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div key={index} className="flex justify-center overflow-hidden rounded-lg">
              <Image
                src={cert.src}
                alt={cert.alt}
                width={400}
                height={560}
                className="object-contain transition-transform duration-300 ease-in-out hover:scale-105"
                data-ai-hint={cert.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
