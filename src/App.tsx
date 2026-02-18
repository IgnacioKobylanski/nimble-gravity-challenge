import { JobBoard } from './components/JobBoard/JobBoard';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header style={{ marginBottom: '2rem', borderBottom: '1px solid #eee' }}>
        <h1>Positions Portal</h1>
      </header>
      
      <main>
        <JobBoard />
      </main>
    </div>
  );
}
export default App;