const { Router } = require('express');
const ContactController = require('../controllers/ContactController');
const routes = Router();

routes.post('/contacts', ContactController.create);
routes.get('/contacts', ContactController.index);
routes.get('/contacts/:id', ContactController.show);
routes.put('/contacts/:id', ContactController.update);
routes.delete('/contacts/:id', ContactController.delete);

module.exports = routes;
