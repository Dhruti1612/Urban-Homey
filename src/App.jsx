import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Directory from "./Components/Directory";
import ResidentDetails from "./Components/ResidentDetails";
import MyListings from "./Components/MyListings";
import ListingDetails from "./Components/ListingDetails";
import Flatmates from "./Components/Flatmates";
import Navbar from "./Components/Navbar";
import FlatmatesDetails from "./Components/FlatmatesDetails";
import Subscription from "./Components/Subscription";
import UserVerification from "./Components/UserVerificatio";
import Verification from "./Components/Verification";
import Dashboard from "./Components/Dashboard";
import Profile from "./Components/Profile";
import Support from "./Components/Support";
import SupportDetails from "./Components/SupportDetails";




function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/users" element={<Directory />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={ <><Navbar /> <Profile /></>} />
         <Route path="/users/:id" element={ <><Navbar /> <ResidentDetails /></>} />
         <Route path="/listing" element={ <><Navbar /> <MyListings /></>} />
         <Route path="/listing/:id" element={ <><Navbar /> <ListingDetails /></>} />
         <Route path="/flatmates" element= {<><Navbar />  <Flatmates /> </> } />
         <Route path="/flatmates/:id" element={ <><Navbar /><FlatmatesDetails /></>} />
         <Route path="/subscription" element={ <><Navbar /><Subscription /></>} />
          <Route path="/userverification" element={ <><Navbar /><UserVerification /></>} />
        <Route path="/verification" element={<> <Navbar /> <Verification /></>} />
        <Route path="/support" element={<> <Navbar /> <Support /></>} />
        <Route path="/support/:id" element={<> <Navbar /> <SupportDetails /></>} />
       

         

         
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;