const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            About Me
          </h2>

          <div className="bg-gradient-card backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-card border border-border/50">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                I'm a passionate Full Stack Developer and AI Developer from
                Karachi, Pakistan, with expertise in building modern web
                applications and AI assistants. I'm currently studying at GIAIC
                (Governor Initiative Artificial Intelligence & Computing), where
                I'm mastering Python and AI development in Quarter 3.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                My journey in technology has been driven by curiosity and a
                desire to create meaningful digital experiences. I specialize in
                React, Next.js, TypeScript, and modern AI technologies, always
                staying at the forefront of technological innovation.
              </p>

              <p className="text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or mentoring fellow
                developers. I believe in the power of technology to transform
                lives and am committed to building solutions that make a
                positive impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
