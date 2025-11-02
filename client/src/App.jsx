import Navbar from "./components/Navbar";
import { Outlet, Route, Routes } from "react-router";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import TV from "./pages/TV";
import TrendingM from "./pages/movies/TrendingM";
import PopularM from "./pages/movies/PopularM";
import TopM from "./pages/movies/TopM";
import UpcomingM from "./pages/movies/UpcomingM";
import NowM from "./pages/movies/NowM";
import DetailsM from "./pages/movies/DetailsM";
import GenreM from "./pages/movies/GenreM";
import Search from "./pages/Search";
import TrendingTV from "./pages/tv/TrendingTV";
import PopularTV from "./pages/tv/PopularTV";
import TopTV from "./pages/tv/TopTV";
import OnTheAir from "./pages/tv/OnTheAir";
import AiringToday from "./pages/tv/AiringToday";
import GenreTV from "./pages/tv/GenreTV";
import DetailsTV from "./pages/tv/DetailsTV";
import Saved from "./pages/Saved";
import Auth from "./pages/Auth";

function App() {
  const Layout = () => {
    return (
      <>
        <Navbar />
        <Outlet />
        <Footer />
      </>
    );
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/movies">
          <Route path="trending" element={<TrendingM />} />
          <Route path="popular" element={<PopularM />} />
          <Route path="top-rated" element={<TopM />} />
          <Route path="upcoming" element={<UpcomingM />} />
          <Route path="now-playing" element={<NowM />} />
          <Route path=":movieId" element={<DetailsM />} />
          <Route path="genre/:id" element={<GenreM />} />
        </Route>

        <Route path="/tv">
          <Route index element={<TV />} />
          <Route path="trending" element={<TrendingTV />} />
          <Route path="popular" element={<PopularTV />} />
          <Route path="top-rated" element={<TopTV />} />
          <Route path="airing-today" element={<AiringToday />} />
          <Route path="on-the-air" element={<OnTheAir />} />
          <Route path=":TVid" element={<DetailsTV />} />
          <Route path="genre/:id" element={<GenreTV />} />
        </Route>

        <Route path="search/:query" element={<Search />} />
        <Route path="saved" element={<Saved />} />
        <Route path="auth" element={<Auth />} />
      </Route>
    </Routes>
  );
}

export default App;
