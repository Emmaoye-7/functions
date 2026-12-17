import { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    person: {
      fullName: 'Amina Diallo',
      bio: 'A curious creator who loves bringing people and ideas together through thoughtful design.',
      imgSrc:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=720&h=900&q=85',
      profession: 'Product Designer',
    },
    shows: false,
    elapsedSeconds: 0,
  };

  componentDidMount() {
    this.timerId = window.setInterval(() => {
      this.setState(({ elapsedSeconds }) => ({
        elapsedSeconds: elapsedSeconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    window.clearInterval(this.timerId);
  }

  handleToggleProfile = () => {
    this.setState(({ shows }) => ({ shows: !shows }));
  };

  render() {
    const { person, shows, elapsedSeconds } = this.state;

    return (
      <main className="page-shell">
        <section className="profile-app" aria-labelledby="page-title">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>
          <h1 id="page-title">Meet the person behind the ideas.</h1>
          <p className="page-description">
            Get to know someone new, one profile at a time.
          </p>

          <button
            className="toggle-button"
            type="button"
            onClick={this.handleToggleProfile}
            aria-expanded={shows}
            aria-controls="person-profile"
          >
            {shows ? 'Hide profile' : 'Show profile'}
            <span aria-hidden="true">{shows ? '−' : '+'}</span>
          </button>

          {shows && (
            <article className="profile-card" id="person-profile">
              <img
                className="profile-image"
                src={person.imgSrc}
                alt={`Portrait of ${person.fullName}`}
              />
              <div className="profile-copy">
                <p className="profile-profession">{person.profession}</p>
                <h2>{person.fullName}</h2>
                <p className="profile-bio">{person.bio}</p>
              </div>
            </article>
          )}

          <p className="mount-timer" aria-live="polite">
            Time since mount: <strong>{elapsedSeconds}</strong>{' '}
            {elapsedSeconds === 1 ? 'second' : 'seconds'}
          </p>
        </section>
      </main>
    );
  }
}

export default App;
