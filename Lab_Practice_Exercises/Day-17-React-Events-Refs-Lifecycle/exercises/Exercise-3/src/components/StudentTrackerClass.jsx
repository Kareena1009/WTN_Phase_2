import { Component } from 'react';

class StudentTrackerClass extends Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 };
  }

  componentDidMount() {
    this.props.onLog('componentDidMount() — StudentTracker mounted & timer started');
    this.timer = setInterval(() => {
      this.setState((prev) => ({ seconds: prev.seconds + 1 }));
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.studentName !== this.props.studentName) {
      this.props.onLog(`componentDidUpdate() — studentName changed: ${prevProps.studentName} -> ${this.props.studentName}`);
    } else if (prevState.seconds !== this.state.seconds) {
      this.props.onLog(`componentDidUpdate() — timer ticked to ${this.state.seconds}s`);
    }
  }

  componentWillUnmount() {
    clearInterval(this.timer);
    this.props.onLog('componentWillUnmount() — timer cleared & component unmounted');
  }

  render() {
    return (
      <div className="tracker">
        <h3>Tracking: {this.props.studentName}</h3>
        <p>Active session time: <strong>{this.state.seconds}s</strong></p>
      </div>
    );
  }
}

export default StudentTrackerClass;
