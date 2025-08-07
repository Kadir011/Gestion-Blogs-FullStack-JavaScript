import BlogModel from '../models/BlogModel.js';

// Mostrar todos los blogs
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await BlogModel.findAll();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mostrar un blog por id
export const getBlogById = async (req, res) => {
  try {
    const blog = await BlogModel.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog no encontrado..' });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear un blog
export const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newBlog = await BlogModel.create({ title, content });
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar un blog
export const updateBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const blog = await BlogModel.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog no encontrado..' });
    await blog.update({ title, content });
    res.json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar un blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await BlogModel.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog no encontrado..' });
    await blog.destroy();
    res.json({ message: 'Blog eliminado exitosamente..' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

