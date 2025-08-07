import express from 'express';
import { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog } from '../controllers/BlogController.js';

const router = express.Router();

router.get('/', getAllBlogs);
router.get('/:id', getBlogById);
router.post('/create', createBlog);
router.put('/edit/:id', updateBlog);
router.delete('/delete/:id', deleteBlog);

export default router;

