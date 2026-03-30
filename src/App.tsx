import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import SPVStructure from './pages/SPVStructure';
import InvestorProcess from './pages/InvestorProcess';
import Opportunities from './pages/Opportunities';
import Insights from './pages/Insights';
import Contact from './pages/Contact';
import ApplyAccount from './pages/ApplyAccount';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/spv-structure" element={<SPVStructure />} />
          <Route path="/investor-process" element={<InvestorProcess />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/apply" element={<ApplyAccount />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
