import GeneralInfo from './components/GeneralInfo';
import EducationSection from './components/Education';
import ExperienceSection from './components/Experience';
import './styles/App.css';

function App() {
  return (
    <div className="app-container">
      {/* We give the header section a class so we can hide it later */}
      <div className="header-controls no-print">
        <h1>CV / Résumé Builder</h1>
        <button onClick={() => window.print()} className="print-btn">
          Print / Export PDF
        </button>
      </div>
      
      <main>
        <GeneralInfo />
        <EducationSection />
        <ExperienceSection />
      </main>
    </div>
  );
}
export default App;