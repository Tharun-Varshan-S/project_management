import mongoose from 'mongoose';

const columnSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    order: Number
  },
  { _id: false }
);

const boardSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    columns: [columnSchema]
  },
  { timestamps: true }
);

export default mongoose.model('Board', boardSchema);
