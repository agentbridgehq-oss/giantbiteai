import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Utensils } from "lucide-react";
import HomeChat from "./HomeChat";
import PhoneMockup from "./PhoneMockup";

export default function Hero() {
  return (
    <section className="kitchen" aria-labelledby="kitchen-title">
      <div className="intro">
        <div className="eyebrow"><Utensils size={17} /> Your AI cooking companion</div>
        <h1 id="kitchen-title">What’s for<br/><em>dinner?</em></h1>
        <p>Type what you have or snap a fridge photo. Get a recipe you can follow, with hands-free steps and a coach to help as you cook.</p>
        <div className="actions">
          <Link to="/cook" className="btn-ember">Start cooking <ArrowRight size={20}/></Link>
          <a href="#how">How it works <ChevronDown size={17}/></a>
        </div>
        <small>Free to start · No account needed · No ads</small>
        <div className="coach"><HomeChat /></div>
      </div>
      <div className="feature">
        <figure>
          <img src="/hero-dish.webp" alt="Golden salmon fillets searing in a cast iron skillet with herbs and charred lemon" />
          <figcaption><span>Kitchen inspiration</span>Pan-seared salmon</figcaption>
        </figure>
        <details>
          <summary>Preview a recipe <ChevronDown size={18}/></summary>
          <div className="py-6"><PhoneMockup /></div>
        </details>
      </div>
    </section>
  );
}
