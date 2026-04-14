import React from "react";
import { BrowserRouter as Router, Route, Switch, Link } from "react-router-dom";
import AnimationOne from "./animation1/AnimationOne";
import AnimationTwo from "./animation2/AnimationTwo";
import AnimationThree from "./animation3/AnimationThree";

function App() {
  return (
    <Router>
      <div>
        <h1>Animation Demo</h1>

        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/animation1">Animation 1</Link></li>
            <li><Link to="/animation2">Animation 2</Link></li>
            <li><Link to="/animation3">Animation 3</Link></li>
          </ul>
        </nav>

        <Switch>
          <Route exact path="/" render={() => <h2>Select an animation</h2>} />
          <Route path="/animation1" component={AnimationOne} />
          <Route
              path="/animation2"
              render={() => (
                <div style={{ width: "100%", height: "100vh" }}>
                  <AnimationTwo />
                </div>
              )}
            />
          <Route path="/animation3" component={AnimationThree} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;