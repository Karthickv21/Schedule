import candidateDetails from '../models/userModel.js';

const postSchedule = async (req,res) => {
    try {
    const newSchedule = new candidateDetails(req.body);
    await newSchedule.save();
    res.status(201).json({ message: 'Schedule added successfully', data: newSchedule });
  } catch (error) {
    res.status(500).json({ message: 'Error saving data', error });
  }
}

export default postSchedule;