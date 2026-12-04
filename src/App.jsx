import Container from "./components/Container";
import StudentForm from "./components/StudentForm";
import SayHello from "./components/SayHello";
import Welcome from "./components/Welcome";
import ProductList from "./components/ProductList";
import ProductCard from "./components/ProductCard";
import WelcomeBanner from "./components/WelcomeBanner";
import CostList from "./components/CostList";
import TaskList from "./components/TaskList";
import SalaryList from "./components/SalaryList";
import Counter from "./components/Counter";
import CourseForm from "./components/CourseForm";
import PasswordInput from "./components/PasswordInput";
import LightSwitch from "./components/LightSwitch";
import ContactForm from "./components/ContactForm";
import WelcomeMessage from "./components/WelcomeMessage";
import AddTwo from "./components/AddTwo";
import Header from "./components/Header";
import Menu from "./components/Menu";
import MakeAnnoucement from "./components/MakeAnnouncement";
import Login from "./components/Login";
import BookingForm from "./components/BookingForm";
import AddProductForm from "./components/AddProductForm";
import Features from "./components/Features";
import StoreItem from "./components/StoreItem";
import StoreList from "./components/StoreList";
import { Toaster } from "react-hot-toast";




 function App() {
  return(
    <>

    <Container>
      <Toaster/>
      <Header />
      <StudentForm />
      <Login />
      <SayHello />
      <Welcome />
      <MakeAnnoucement/>
      <div className="flex flex-col items-center w-full border">
    <h2 className="font-bold text-5xl"> Our Products </h2>
    <ProductList/>
      </div>

      <div>
      <h1> Main Products </h1>
      </div>
      <ProductCard/>
      <AddTwo />
      <WelcomeBanner />
      <CostList />
      <TaskList />
      <SalaryList />
      <Counter />
      <Menu />
      <WelcomeMessage />
      <ContactForm />
      <Features />
      <StoreItem />
      <StoreList />
      <CourseForm />
      <AddProductForm />
      <PasswordInput />
      <LightSwitch />
      <BookingForm />
    </Container>

  </>
    
  );
}

export default App;