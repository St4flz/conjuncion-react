import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Loading from './pages/Loading';
import Propositions from './pages/Propositions';
import Operations from './pages/Operations';
import Table from './pages/Table';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <main className="flex-1 p-8 pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/loading" element={<Loading />} />
            <Route path="/propositions" element={<Propositions />} />
            <Route path="/operations" element={<Operations />} />
            <Route path="/table" element={<Table />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
