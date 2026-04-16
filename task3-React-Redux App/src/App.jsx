import PostForm from "./postForm";
import PostList from "./PostList";
import './style.css';

const App = () => (
  <div className="app">
    <header className="app-header">
      <div className="header-inner">
        <div className="logo">BlueOC<span>Posts</span></div>
        <p className="tagline">Powered by React · Redux · JSONPlaceholder</p>
      </div>
    </header>

    <main className="app-main">
      <PostForm />
      <PostList />
    </main>
  </div>
);

export default App;