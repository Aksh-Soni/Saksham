import express from 'express';
import { submitContact, getAllContacts, markAsRead, deleteContact } from '../controller/contactController.js';
import isAdmin from '../middleware/adminMiddleware.js';

const contactRouter = express.Router();

contactRouter.post('/', submitContact);
contactRouter.get('/', isAdmin, getAllContacts);
contactRouter.put('/:id/read', isAdmin, markAsRead);
contactRouter.delete('/:id', isAdmin, deleteContact);

export default contactRouter;
