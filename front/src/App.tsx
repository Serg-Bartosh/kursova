import { Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Home from "./pages/home";
import Login from "./pages/login";
import Registration from "./pages/registration";
import CreateFundraiser from "./pages/create_fundraiser";
import Fundraisers from "./pages/fundraiser";
import LogisticsOffer from "./pages/logisticsOffer";
import CreateLogisticOffer from "./pages/create_logistics_offer";


export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/create_fundraiser" element={<CreateFundraiser />} />
        <Route path="/fundraisers" element={<Fundraisers />} />
        <Route path="/logistics_offer" element={<LogisticsOffer />} />
        <Route path="/logistics_offer/create" element={<CreateLogisticOffer />} />
      </Routes>
    </>
  );
}
