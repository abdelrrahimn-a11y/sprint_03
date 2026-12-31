import ProductSection from './components/ProductSection.jsx';
export default function App() {
  return <main className="page-shell">
    <header className="site-header">
    <a className="brand" href="/">
    <span className="brand-mark">A.N</span> ABDERRAHIM 
    <span className="brand-light">/ STORE</span></a>
    <span className="header-note">DESIGNED FOR EVERYDAY</span></header><ProductSection />
    <footer className="site-footer"><span>SPRINT 03 · REACT FUNDAMENTALS</span><span>PRODUCT SECTION DEMO</span></footer></main>;
}