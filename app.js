const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();

// Handlebars configuration with helpers defined inline
app.engine('.hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views/layouts'),
  partialsDir: [path.join(__dirname, 'views/partials')],
  helpers: {
    // Content that can be rendered in specific areas of the layout
    section: function (name, options) {
      if (!this._sections) this._sections = {};
      this._sections[name] = options.fn(this);
      return null;
    }
  }
}));

app.set('view engine', '.hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

// Resume data (render context)
const resume = {
  name: 'HENG Bunkheang',
  title: 'Day Trader & Web App Developer',
  summary: 'Currently I am a day trader and a web app developer in Cambodia.',
  skills: ['JavaScript', 'Node.js', 'Express', 'Handlebars', 'Trading', 'Web Development'],
  experience: [
    {
      company: 'Self-Employed',
      role: 'Day Trader',
      period: '2024 - Present',
      details: 'Trading financial markets and managing personal investments.'
    },
    {
      company: 'Freelance',
      role: 'Web App Developer',
      period: '2023 - Present',
      details: 'Building web applications for clients and personal projects.'
    }
  ],
  education: [
    {
      school: 'AUPP (American University of Phnom Penh)',
      degree: 'BSc (in progress)',
      year: '2026'
    }
  ]
};

app.get('/', (req, res) => {
  res.render('resume', { ...resume, pageTitle: 'Resume' });
});

app.get('/skills', (req, res) => {
  res.render('skills', { name: resume.name, title: resume.title, skills: resume.skills, pageTitle: 'Skills' });
});

app.get('/experience', (req, res) => {
  res.render('experience', { name: resume.name, title: resume.title, experience: resume.experience, pageTitle: 'Experience' });
});

app.get('/education', (req, res) => {
  res.render('education', { name: resume.name, title: resume.title, education: resume.education, pageTitle: 'Education' });
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
