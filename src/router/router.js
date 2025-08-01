import express from 'express';
import postSchedule from '../controllers/postController.js';
import getSchedule from '../controllers/getController.js';


const daySelector = express.Router();
daySelector.post('/postschedule',postSchedule);
daySelector.get('/getschedule',getSchedule);

export default daySelector;