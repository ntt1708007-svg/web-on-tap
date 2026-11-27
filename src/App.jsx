import StudyWorkspace from './components/TreeView/StudyWorkspace';
import { mockStudyData } from './data/mockData';
import './App.css';

function App() {
  return <StudyWorkspace data={mockStudyData} />;
}

export default App;