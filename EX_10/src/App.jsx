import Header from "./components/Header";
import Banner from "./components/Banner";
import Menu from "./components/Menu";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <div className="pizza-page">
      <Header />
      <Banner />
      <Menu />
      <BookingForm />
    </div>
  );
}

export default App;