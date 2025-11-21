import React, { useEffect, useRef, useState } from "react";

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

const ServicesSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const services: Service[] = [
    {
      title: "Accommodation",
      description:
        "Luxurious rooms and suites designed for ultimate comfort, blending modern amenities with natural serenity.",
      icon: (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 70.866 70.866"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <g>
            <path
              d="M58.501,54.815h6.939V19.521c0-1.917-1.554-3.47-3.47-3.47l0,0c-1.916,0-3.47,1.553-3.47,3.47V54.815z"
              fill="#FFFFFF"
              stroke="#040000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d="M5.426,54.815V27.774c0-1.917,1.554-3.47,3.471-3.47c1.916,0,3.469,1.553,3.469,3.47v27.041H5.426z"
              fill="#FFFFFF"
              stroke="#040000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <rect
              fill="#FFFFFF"
              height="13.596"
              stroke="#040000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeMiterlimit="10"
              strokeWidth="3"
              width="46.136"
              x="12.365"
              y="36.756"
            />
            <circle
              cx="50.371"
              cy="28.913"
              fill="#FFFFFF"
              r="4.053"
              stroke="#040000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <polygon
              fill="#FFFFFF"
              points="12.365,42.9 42.078,42.9 42.078,23.802 12.365,27.736"
              stroke="#040000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
          </g>
        </svg>
      ),
      features: ["Premium Suites", "Ocean View Rooms", "Family Cottages"],
    },
    {
      title: "Adventure Activities",
      description:
        "Thrilling outdoor experiences from hiking trails to water sports, crafted for the adventurous spirit.",
      icon: (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 535.88 535.88"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <g>
            <g>
              <path d="M194.241,94.834c23.495,0,42.477-19.106,42.477-42.591c0-23.495-18.981-42.467-42.477-42.467
                c-23.476,0-42.591,18.972-42.591,42.467C151.65,75.729,170.766,94.834,194.241,94.834z"/>
              <path d="M505.213,378.238c-5.804-10.892-15.176-10.863-20.922,0.058l-7.115,13.521c-5.756,10.92-20.416,19.775-32.751,19.775
                h-16.764c-12.345,0-29.644,6.847-38.642,15.28l-32.445,30.438c-8.999,8.435-25.704,11.896-37.313,7.698l-16.839-6.072
                c-7.479-2.706-17.997-3.815-27.693-3.299l62.691-300.569v-0.774c0-5.279-4.322-9.725-9.725-9.725
                c-4.887,0-8.616,3.796-9.658,8.559l-14.038,67.377c-0.755-0.287-1.511-0.574-2.305-0.774l-59.966-15.061l-17.011-65.656
                c-3.099-11.953-15.616-21.631-27.952-21.631h-40.038c-1.788,0-3.557,0.258-5.316,0.641l0.229-0.641c0,0-56.371,7.708-68.477,55.53
                c-12.097,47.822,13.961,97.375,13.961,97.375l0.01-0.038l-48.702,200.01c-0.373,2.065-0.507,4.063-0.507,6.053
                c0,2.438,0.373,4.771,0.909,7.048l-8.004-2.937c-11.58-4.245-25.608,1.167-31.336,12.097l-7.2,13.789
                c-5.728,10.94-0.354,19.795,11.981,19.795h486.004c12.336,0,24.308-9.812,26.727-21.908l7.994-39.98
                c2.42-12.097-0.324-30.733-6.139-41.626L505.213,378.238z M191.487,465.382l-19.221-6.694
                c-11.657-4.055-28.831-0.994-38.374,6.838l-24.002,19.718c-1.416,1.166-3.051,2.18-4.762,3.117
                c0.497-1.138,0.985-2.285,1.339-3.49l51.417-156.921l44.054,139.832C198.133,467.236,194.547,466.443,191.487,465.382z
                 M197.856,233.443l5.651-24.776l4.437,19.508c3.997,12.67,15.568,13.961,15.568,13.961l69.251,17.557
                c1.032,0.191,2.018,0.239,3.021,0.287l-38.202,183.399L197.856,233.443z"/>
            </g>
          </g>
        </svg>
      ),
      features: ["Jungle Trekking", "Kayaking & Rafting", "Mountain Biking"],
    },
     {
      title: "Wellness & Spa",
      description:
        "Rejuvenate your mind and body with holistic treatments, yoga sessions, and therapeutic spa rituals.",
      icon: (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 50 50"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
          fill="#000000"
        >
          <path d="M47.231 41h-16.231v4h16.397c1.348 0 1.603-1.175 1.603-1.175v-.97s-.012-1.855-1.769-1.855zm-2.245-.79c2.214 0 4.014-1.802 4.014-4.022 0-2.227-1.8-4.023-4.014-4.023-2.211 0-4.006 1.797-4.006 4.023 0 2.219 1.795 4.022 4.006 4.022zm-8.454-.21c2.106 0 3.8-1.484 3.8-3.587-.001-2.099-1.701-3.2-3.791-3.216l-5.541.702v6.101h5.532zm-18.009-26.067c2.459 0 4.448-2 4.448-4.467 0-2.467-1.989-4.466-4.448-4.466-2.457 0-4.449 1.999-4.449 4.466s1.992 4.467 4.449 4.467zm-4.542 14.456l-.04-.058-2.016-4.694-.003 9.363h6.025l1.316-1.4-3.569-1.374c-.846-.318-1.447-1.038-1.713-1.837zm1.277-.421c.195.438.556.793 1.01.956l6.877 2.549c.88.389 1.908-.015 2.294-.898.386-.889-.015-1.924-.896-2.311l-6.345-2.396-1.96-4.701 1.278-.476 1.661 4.028 4.823 1.788v-4.922l2.56 1.523 1.276 6.428c.313.918 1.304 1.401 2.218 1.084.905-.314 1.386-1.315 1.075-2.229l-1.43-6.191c-.094-.347-.293-.65-.562-.877-.733-.812-4.44-4.957-4.704-5.234-.387-.388-1.272-1.089-2.944-1.089h-6c-3.41 0-4.066 3.48-3.369 5.25l3.138 7.718zm14.742 6.032h-27.033c-.984 0-1.967.555-1.967 1.776v9.224h29v-11z"/>
        </svg>
      ),
      features: ["Ayurvedic Therapies", "Yoga & Meditation", "Hot Stone Massage"],
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 px-6 md:px-10 bg-background overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p
            className={`text-secondary uppercase tracking-[0.25em] text-sm font-medium mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            What We Offer
          </p>
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-dark transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Our Services
          </h2>
          <div
            className={`w-24 h-1 bg-accent mx-auto mt-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-neutral-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-secondary/30 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${300 + index * 150}ms`,
              }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-secondary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="w-20 h-20 mx-auto mb-6  text-secondary group-hover:text-secondary transition-colors duration-500 group-hover:scale-110 transform">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-semibold text-neutral-dark mb-4 text-center group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-neutral-dark/70 text-center mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-sm text-neutral-dark/80"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-dark/10">
                  <button className="w-full py-3 px-6 rounded-full bg-primary text-neutral-white font-medium hover:bg-secondary transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
