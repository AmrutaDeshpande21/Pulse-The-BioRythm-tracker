import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Settings from './pages/Settings';
import HabitEditor from './pages/HabitEditor';
import { useAuth } from './hooks/useAuth';

const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Switch>
        <Route path="/" exact component={user ? Dashboard : Login} />
        <Route path="/signup" component={Signup} />
        <Route path="/settings" component={Settings} />
        <Route path="/habit-editor" component={HabitEditor} />
      </Switch>
    </Router>
  );
};

export default App;