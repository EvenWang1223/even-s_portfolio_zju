import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Footer from './components/Footer';
import './App.css';
import "./css/Typography.css";
import News from "./components/News.jsx";
import Projects from "./components/Projects.jsx";
import { EducationSection, AwardsSection } from "./components/AcademicBackground.jsx";
import LanguageProvider from './i18n/LanguageContext';

function App() {
    return (
        <LanguageProvider>
            <div className="App">
                <Header />
                <div className="main-layout">
                    <aside className="left-hero">
                        <Hero />
                    </aside>
                    <main className="right-content">
                        <div className="content-shell">
                            <About />
                            <News />
                            <EducationSection />
                            <Projects />
                            <Experience />
                            <AwardsSection />
                        </div>
                    </main>
                </div>
                <Footer />
            </div>
        </LanguageProvider>
    );
}

export default App;