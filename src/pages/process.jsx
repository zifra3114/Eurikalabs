import { Search, Lightbulb, Wrench, Rocket } from "lucide-react";
import "../App.css";

const steps = [
  {
    title: "Discovery & Strategy",
    desc: "We begin by deeply understanding your brand, goals, and audience. Through collaborative workshops, we define the strategic foundation.",
    icon: Search,
  },
  {
    title: "Creative Exploration",
    desc: "Our team explores diverse creative directions. We present concepts that balance innovation with strategic thinking.",
    icon: Lightbulb,
  },
  {
    title: "Refinement & Engineering",
    desc: "Selected concepts are meticulously refined. Every detail is considered, tested, and optimized for maximum impact.",
    icon: Wrench,
  },
  {
    title: "Launch & Evolution",
    desc: "We ensure smooth deployment and provide ongoing support. Your project continues to evolve with strategic improvements.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section className="process-section" id= "process"  >
      <div className="process-content" data-aos="zoom-in-up">
        <h5>Our Process</h5>
        <h1>How We Work</h1>
        <p>"We engineer solutions that balance artistry with strategy."</p>
      </div>
      <div className="timeline">
        {steps.map((item, index) => {
          const Icon = item.icon;
          const isLeft = index % 2 === 0;

          return (
            <div
              key={index}
              className={`timeline-item ${isLeft ? "left" : "right"}`}
            >
              <div className="timeline-dot">
                <div className="dot-outer">
                  <div className="dot-inner"></div>
                </div>
              </div>

              <div className="process-card" data-aos="zoom-in-up">
                <div className="card-header">
                  {isLeft ? (
                    <>
                      <h3>{item.title}</h3>
                      <div className="process-icon">
                        <Icon size={28} />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="process-icon">
                        <Icon size={28} />
                      </div>
                      <h3>{item.title}</h3>
                    </>
                  )}
                </div>

                <p>{item.desc}</p>
                <span className="step">0{index + 1}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
