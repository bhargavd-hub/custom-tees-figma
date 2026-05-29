import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/home/page";
import ListingPage from "./pages/listing/page";
import DetailPage from "./pages/detail/page";
import PageNavigator, { ScrollToTop } from "./components/layout/PageNavigator";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/listing" element={<ListingPage />} />
        <Route path="/detail" element={<DetailPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <PageNavigator />
    </BrowserRouter>
  );
}
