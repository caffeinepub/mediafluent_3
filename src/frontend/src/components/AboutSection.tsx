export default function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
            About MEDIAFLUENT
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <p>
              MEDIAFLUENT is a trusted marketplace for buying and selling YouTube channels.
            </p>
            <p>
              We connect serious buyers with genuine sellers and ensure a smooth, transparent, 
              and secure transaction process.
            </p>
            <p className="text-foreground font-semibold">
              Our mission is to help creators and investors grow their digital assets 
              safely and profitably.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
