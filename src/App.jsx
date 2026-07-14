import './App.css';
import { CommentForm } from './components/CommentForm';
import { HtmlPreview } from './components/HtmlPreview';
import { SecurityChecklist } from './components/SecurityChecklist';

function App() {
  return (
    <main className="container">
      <header className="hero">
        <h1>Seguridad web con Express y React</h1>
        <p>
          Práctica guiada: HTTPS, XSS, CSRF, Helmet.js, validación y Lighthouse.
        </p>
      </header>

      <SecurityChecklist />
      <CommentForm />
      <HtmlPreview />
    </main>
  );
}

export default App;