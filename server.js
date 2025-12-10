import express from 'express';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';

import homeRouter from './routers/home.r.js';
import categoryRouter from './routers/category.r.js';
import productRouter from './routers/product.r.js';
import authRouter from './routers/auth.r.js';
import userM from './models/user.m.js';

const app = express();
const port = 3000;

app.use(session({
  secret: 'your_secret_key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } 
}));

const hbs = create({
  extname: '.hbs',
  layoutsDir: 'views/layouts/',
  defaultLayout: 'main',
  helpers: {
    ifEquals: function (a, b, options) {
      return a === b ? options.fn(this) : options.inverse(this);
    },
    pages: function (n, options) {
      let accum = '';
      for (let i = 1; i <= n; ++i) {
        options.data.index = i;
        options.data.first = i === 1;
        options.data.last = i === n;
        accum += options.fn(i);
      }
      return accum;
    },
    sum: (a, b) => a + b
  },
});

app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.use(express.static('public'));

app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/imgs', express.static(__dirname + '/assets/imgs'));

app.use(async (req, res, next) => {
  if (req.session.userId) {
    try {
      const user = await userM.oneById(req.session.userId);
      if (user) {
        user.initials = user.name.split(' ').map(n => n.charAt(0).toUpperCase()).join('');
        res.locals.user = user;
      }
    } catch (error) {
      console.error("Error loading user from session:", error);
    }
  }
  next();
});

app.use('/auth', authRouter);
app.use('/categories', categoryRouter);
app.use('/products', productRouter);
app.use('/', homeRouter);

app.listen(port, () => console.log(`Example app listening on port http://localhost:${port}`));