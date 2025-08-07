import db from '../database/db.js';
import { DataTypes } from 'sequelize';

const BlogModel = db.define('blogs', {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        unique: true
    }
});

export default BlogModel; 


