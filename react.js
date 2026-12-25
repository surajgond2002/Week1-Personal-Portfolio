/* Week 1: React components, props, state, events and JSON data. */
const h = React.createElement;

// Five reusable components
function Header({ title }) {
  return h('header', { className: 'lab-header' },
    h('nav', { className: 'container lab-nav', 'aria-label': 'Main navigation' },
      h('strong', null, title),
      h('a', { href: 'index.html' }, 'Portfolio'),
      h('a', { href: '#components' }, 'Components'),
      h('a', { href: '#blog' }, 'Blog'),
      h('a', { href: 'practice.html' }, 'Practice')));
}

function Footer({ name }) {
  return h('footer', { className: 'lab-footer' }, name + ' | Week 1 MERN');
}

function Button({ children, onClick, type = 'button' }) {
  return h('button', { className: 'button', type, onClick }, children);
}

function Card({ title, category, description, children }) {
  return h('article', { className: 'panel lab-card' },
    h('span', { className: 'tag' }, category),
    h('h3', null, title),
    h('p', null, description), children);
}

class Form extends React.Component {
  state = { name: '' };

  render() {
    return h('form', {
      className: 'lab-form',
      onSubmit: event => {
        event.preventDefault();
        const name = this.state.name.trim();
        if (name) {
          this.props.onAdd(name);
          this.setState({ name: '' });
        }
      }
    },
      h('label', { htmlFor: 'topic' }, 'New learning topic'),
      h('input', {
        id: 'topic',
        value: this.state.name,
        required: true,
        maxLength: 60,
        placeholder: 'e.g. React events',
        onChange: event => this.setState({ name: event.target.value })
      }),
      h(Button, { type: 'submit' }, 'Add topic'));
  }
}

// Assignment 2: React Components Practice
class ComponentsPractice extends React.Component {
  state = {
    topics: [
      { id: 1, name: 'HTML5' },
      { id: 2, name: 'CSS3' }
    ],
    nextId: 3,
    count: 0
  };

  addTopic = name => this.setState(prev => ({
    topics: [...prev.topics, { id: prev.nextId, name }],
    nextId: prev.nextId + 1
  }));

  render() {
    return h('section', {
      id: 'components',
      className: 'lab-section'
    },
      h('p', { className: 'eyebrow' }, 'ASSIGNMENT 2'),
      h('h2', null, 'React Components Practice'),
      h('p', null, 'Five reusable components: Header, Footer, Card, Button and Form. Add a topic or update the counter to see dynamic rendering.'),
      h('div', { className: 'lab-grid two' },
        h('div', { className: 'panel' },
          h('h3', null, 'Add a topic'),
          h(Form, { onAdd: this.addTopic })),
        h(Card, {
          title: 'State and events',
          category: 'Counter',
          description: 'Click to update React state.'
        },
          h('p', { 'aria-live': 'polite' },
            'Clicks: ' + this.state.count),
          h('div', { className: 'actions' },
            h(Button, {
              onClick: () => this.setState(p => ({
                count: p.count + 1
              }))
            }, 'Increment'),
            h(Button, {
              onClick: () => this.setState({ count: 0 })
            }, 'Reset')))),
      h('div', { className: 'lab-grid' },
        this.state.topics.map(topic =>
          h(Card, {
            key: topic.id,
            title: topic.name,
            category: 'Learning topic',
            description: 'Rendered dynamically from React state.'
          },
            h(Button, {
              onClick: () => this.setState(p => ({
                topics: p.topics.filter(item => item.id !== topic.id)
              }))
            }, 'Remove')))));
  }
}

// Mini Project: React Blog UI
class Blog extends React.Component {
  state = {
    posts: [],
    search: '',
    category: 'All',
    loading: true,
    error: ''
  };

  componentDidMount() {
    fetch('posts.json')
      .then(response => {
        if (!response.ok)
          throw new Error('Could not load posts.');
        return response.json();
      })
      .then(posts => this.setState({
        posts,
        loading: false
      }))
      .catch(() => this.setState({
        loading: false,
        error: 'Could not load posts. Open using GitHub Pages or a local web server.'
      }));
  }

  render() {
    const { posts, search, category, loading, error } = this.state;
    const query = search.trim().toLowerCase();

    const categories = [
      'All',
      ...new Set(posts.map(post => post.category))
    ];

    const filtered = posts.filter(post =>
      (category === 'All' || post.category === category) &&
      (post.title + ' ' + post.description + ' ' + post.category)
        .toLowerCase().includes(query)
    );

    return h('section', {
      id: 'blog',
      className: 'lab-section'
    },
      h('p', { className: 'eyebrow' }, 'MINI PROJECT'),
      h('h2', null, 'React Blog UI'),
      h('p', null, 'Blog post cards loaded from a JSON file. Search by keywords and filter by category.'),
      h('div', { className: 'lab-grid two panel' },
        h('div', { className: 'lab-form' },
          h('label', { htmlFor: 'search' }, 'Search posts'),
          h('input', {
            id: 'search',
            type: 'search',
            value: search,
            placeholder: 'Search blog posts...',
            onChange: e => this.setState({
              search: e.target.value
            })
          })),
        h('div', { className: 'lab-form' },
          h('label', { htmlFor: 'category' }, 'Category'),
          h('select', {
            id: 'category',
            value: category,
            onChange: e => this.setState({
              category: e.target.value
            })
          }, categories.map(c =>
            h('option', { key: c }, c))))),
      h('p', { role: 'status' },
        loading ? 'Loading posts...' :
        error || `${filtered.length} post(s) found`),
      !loading && !error && filtered.length === 0
        ? h('p', null, 'No matching posts. Try another search.')
        : null,
      h('div', { className: 'lab-grid' },
        filtered.map(post =>
          h(Card, {
            key: post.id,
            title: post.title,
            category: post.category,
            description: post.description
          }, h('small', null, post.readTime)))));
  }
}

function App() {
  return h('div', null,
    h(Header, { title: 'Week 1 React Lab' }),
    h('main', { className: 'container lab-main' },
      h(ComponentsPractice),
      h(Blog)),
    h(Footer, { name: 'Surajkumar Gond' }));
}

const root = document.getElementById('root');

if (ReactDOM.createRoot)
  ReactDOM.createRoot(root).render(h(App));
else
  ReactDOM.render(h(App), root);
