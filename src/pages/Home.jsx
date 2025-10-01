import Hero from '../components/Hero';
import Services from '../components/Services';
import CostEstimator from '../components/CostEstimator';
import WhyChooseUs from '../components/WhyChooseUs';
import CallToAction from '../components/CallToAction';

const Home = () => {
  return (
    <div>
      <Hero />
      <Services />
      <CostEstimator />
      <WhyChooseUs />
      <CallToAction />
    </div>
  );
};

export default Home;
