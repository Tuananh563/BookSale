import Banner from './components/Banner';
import Header from './components/Header';
import HomePage from './components/Homepage';
import Footer from './components/Footer';

function App() {
    return (
        <div>
            <Header />
            <main>
                <Banner />
                <HomePage />
            </main>
            <Footer />
        </div>
    );
}

export default App;
