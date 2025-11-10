import Course from "../models/Course.js";

export const getCourses = async (req, res) => {
  const courses = await Course.find().populate('createdBy','name role');
  res.json(courses);
};

export const addCourse = async (req, res) => {
  try {
    const { title, description, content } = req.body;
    if (!title) return res.status(400).json({ message: "Title required" });
    const course = await Course.create({ title, description, content, createdBy: req.user._id });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
