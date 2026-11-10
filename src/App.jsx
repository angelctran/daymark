import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';

function App() {

  return (
    <div className="app">
      <Sidebar currentPage="Overview" />
      <div className="main">
        <Header />
        <main>
          <h1>Overview</h1>
        </main>
        <Footer />
      </div>
    </div>
  )

}

export default App
