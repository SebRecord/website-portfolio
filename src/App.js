import { Route , Routes , BrowserRouter, Navigate } from 'react-router-dom';
import './App.css';
import Home from './components/pages/home/Home';
import Root from './components/pages/Root';
import Gallery from './components/pages/gallery/Gallery';
import GallerySelection from './components/pages/gallery/GallerySelection';
import ImageViewer from './components/pages/gallery/ImageViewer';

function App() {
  return (
    <BrowserRouter basename={`/${process.env.PUBLIC_URL}`}>
      <Routes>
        <Route path="/" element={ <Root />}>
          <Route index element={<Navigate to="home"/>}/>
          <Route path="/home" element={ <Home/> }/>
          <Route path="/gallery" element={ <Gallery/> }/>
          <Route path="/gallery/:tag" element={ <GallerySelection/> }/>
          <Route path="/galleryImage" element={ <ImageViewer/> }/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
