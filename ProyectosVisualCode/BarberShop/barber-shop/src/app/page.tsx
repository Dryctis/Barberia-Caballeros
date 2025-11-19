import Hero from "./components/Hero";
import ServiceList from "./components/ServicesList";
import WhyUs from "./components/WhyUs";
import BookingForm from "./components/BookingSection";
import Footer from "./components/Footer";
import NavBar from "./components/Navbar";

export default function Home() {
  return (
    <> 
     
      <div className="flex-grow">
        <NavBar />
        <Hero />
        <ServiceList/>
        <WhyUs />
        <BookingForm />
      </div>
      
     
      <Footer />
    </>
  );
}